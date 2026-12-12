export function LevelBadge({ level }: { level: number }) {
  return (
    <span className="inline-flex items-baseline gap-2 rounded-full bg-muted px-3 py-1 text-sm font-semibold">
      Nível <strong className="text-lg font-extrabold tabular-nums">{level.toLocaleString('pt-BR')}</strong>
    </span>
  );
}
