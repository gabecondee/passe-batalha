import { ChevronRight, CircleHelp, FileText, Link2, Moon, Shield, Sun, UserRound } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const sections = [
  { icon: Link2, title: 'Integrações', description: 'Conecte suas ferramentas ao Passe de Batalha.', to: '/settings/integrations' },
  { icon: CircleHelp, title: 'Suporte', description: 'Envie dúvidas, sugestões ou relatos de problemas pelo WhatsApp.', href: 'https://wa.me/43999817625' },
  { icon: FileText, title: 'Documentos legais', description: 'Consulte os termos de uso e a política de privacidade.', to: '/settings/legal' },
  { icon: Shield, title: 'Conta', description: 'Gerencie sua conta e segurança.', to: '/settings/account' },
] as const;

export default function SettingsHub() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === 'dark';
  const nextTheme = dark ? 'light' : 'dark';
  const ThemeIcon = dark ? Sun : Moon;

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader
          title="Configurações"
          actions={
            <>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}
                onClick={() => setTheme(nextTheme)}
              >
                <ThemeIcon aria-hidden="true" />
              </Button>
              <Button asChild variant="ghost" className="md:hidden">
                <Link to="/profile"><UserRound aria-hidden="true" /> Abrir perfil</Link>
              </Button>
            </>
          }
        />

        <ul className="space-y-3">
          {sections.map(({ icon: Icon, title, description, ...destination }) => {
            const content = (
              <div className="flex items-center gap-3">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold">{title}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
                <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
              </div>
            );

            return (
              <li key={title}>
                <Card asChild variant="interactive">
                  {'href' in destination ? (
                    <a href={destination.href} target="_blank" rel="noopener noreferrer">{content}</a>
                  ) : (
                    <Link to={destination.to}>{content}</Link>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </MainLayout>
  );
}
