import { ChevronRight, FileText, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/card';

const documents = [
  { icon: FileText, title: 'Termos de uso', description: 'Regras e condições de uso da plataforma.', to: '/terms' },
  { icon: Shield, title: 'Política de privacidade', description: 'Como tratamos e protegemos seus dados.', to: '/privacy' },
] as const;

export default function LegalSettings() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader title="Documentos legais" backTo="/settings" />

        <ul className="space-y-3">
          {documents.map(({ icon: Icon, title, description, to }) => (
            <li key={to}>
              <Card asChild variant="interactive">
                <Link to={to}>
                  <div className="flex items-center gap-3">
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{title}</p>
                      <p className="text-sm text-muted-foreground">{description}</p>
                    </div>
                    <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                  </div>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </MainLayout>
  );
}
