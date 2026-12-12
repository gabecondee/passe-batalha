#!/usr/bin/env node
/**
 * Trava de design do Passe de Batalha (ratchet).
 *
 * Conta violações das regras de docs/design-system/DESIGN.md por arquivo e compara com
 * scripts/diagnostics/design-baseline.json. A contagem de um arquivo só pode DIMINUIR:
 * - arquivo novo ou migrado: precisa ter 0 violações;
 * - arquivo legado: não pode piorar.
 *
 * Uso:
 *   node scripts/diagnostics/check-design.mjs                    # valida (use no CI)
 *   node scripts/diagnostics/check-design.mjs --update-baseline  # regrava o baseline (após migrar páginas)
 *   node scripts/diagnostics/check-design.mjs --report           # mostra os maiores ofensores
 *
 * Exceção pontual (exige justificativa na mesma linha):
 *   // design-ignore: motivo
 */
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Raiz do projeto resolvida a partir deste módulo (scripts/diagnostics/ -> raiz), não do cwd.
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = join(ROOT, 'src');
const BASELINE = join(ROOT, 'scripts', 'diagnostics', 'design-baseline.json');

const EXT = /\.(tsx?|css)$/;
const SKIP_FILE = /(\.test\.|\.spec\.|[\\/]integrations[\\/]supabase[\\/]types\.ts$)/;
const SKIP_DIR = new Set(['assets', 'test', 'node_modules']);

// Arquivos onde cor literal é permitida (definição dos tokens).
const TOKEN_FILES = new Set(['src/styles/tokens.css']);

const PALETTE =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';

const RULES = [
  { id: 'cor-literal', re: /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\((?!\s*var\()/, skipTokenFile: true },
  {
    id: 'cor-tailwind-paleta',
    re: new RegExp(
      `\\b(?:bg|text|border|ring|ring-offset|from|via|to|fill|stroke|shadow|outline|divide|decoration|accent|caret)-(?:${PALETTE})-\\d{2,3}`,
    ),
  },
  {
    id: 'valor-arbitrario',
    re: /\b(?:bg|text|border|shadow|ring|from|via|to|w|h|min-w|min-h|max-w|max-h|p[xytblr]?|m[xytblr]?|gap|space-[xy]|rounded|top|left|right|bottom|inset)-\[[^\]]+\]/,
    allow: /var\(--radix|env\(safe-area|calc\(|dvh|svh/,
  },
  { id: 'gradiente', re: /\bbg-(?:gradient-to-|linear-|radial|conic)|\b(?:linear|radial|conic)-gradient\(/ },
  {
    id: 'glow-sombra',
    re: /\bshadow-\[|\bdrop-shadow|box-shadow\s*:|text-shadow|\bshadow-(?:glow|neon)|\bdrop-shadow-/,
  },
  { id: 'blur', re: /\bbackdrop-blur|\bblur-(?:sm|md|lg|xl|2xl|3xl)\b|\bblur\([0-9]/ },
  { id: 'animacao-infinita', re: /repeat:\s*Infinity|\banimate-(?:pulse|bounce|ping)\b|animation:[^;]*\binfinite\b/ },
  { id: 'caixa-alta', re: /\buppercase\b|\btracking-(?:wide|wider|widest)\b|text-transform\s*:\s*uppercase/ },
  { id: 'legado', re: /\bfantasy-card\b|data-theme|contexts\/ThemeContext|ThemeSelector/ },
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (!SKIP_DIR.has(name)) walk(p, out);
    } else if (EXT.test(name) && !SKIP_FILE.test(p)) out.push(p);
  }
  return out;
}

function scan() {
  const result = {};
  for (const file of walk(SRC)) {
    const rel = relative(ROOT, file).split(sep).join('/');
    const lines = readFileSync(file, 'utf8').split('\n');
    const counts = {};
    lines.forEach((line, i) => {
      if (/design-ignore:\s*\S+/.test(line) || /design-ignore:\s*\S+/.test(lines[i - 1] ?? '')) return;
      for (const r of RULES) {
        if (r.skipTokenFile && TOKEN_FILES.has(rel)) continue;
        if (r.re.test(line) && !(r.allow && r.allow.test(line))) counts[r.id] = (counts[r.id] ?? 0) + 1;
      }
    });
    if (Object.keys(counts).length) result[rel] = counts;
  }
  return result;
}

const args = new Set(process.argv.slice(2));
const current = scan();
const total = (o) => Object.values(o).reduce((a, c) => a + Object.values(c).reduce((x, y) => x + y, 0), 0);

if (args.has('--update-baseline')) {
  writeFileSync(BASELINE, JSON.stringify(current, null, 2) + '\n');
  console.log(`Baseline atualizado: ${Object.keys(current).length} arquivos, ${total(current)} violações.`);
  process.exit(0);
}

if (args.has('--report')) {
  const rows = Object.entries(current)
    .map(([f, c]) => [f, Object.values(c).reduce((a, b) => a + b, 0), c])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30);
  for (const [f, n, c] of rows) console.log(String(n).padStart(5), f, JSON.stringify(c));
  console.log(`\nTotal: ${total(current)} violações em ${Object.keys(current).length} arquivos.`);
  process.exit(0);
}

const base = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')) : {};
const errors = [];
for (const [file, counts] of Object.entries(current)) {
  for (const [rule, n] of Object.entries(counts)) {
    const allowed = base[file]?.[rule] ?? 0;
    if (n > allowed) errors.push(`${file}  [${rule}]  ${n} (permitido: ${allowed})`);
  }
}

if (errors.length) {
  console.error('Violações novas das regras de design (veja docs/design-system/DESIGN.md):\n');
  errors.forEach((e) => console.error('  ' + e));
  console.error('\nCorrija usando tokens/componentes. Não atualize o baseline para esconder violações novas.');
  process.exit(1);
}
const left = total(current);
console.log(`Design OK. Dívida restante: ${left} violações em ${Object.keys(current).length} arquivos.`);
