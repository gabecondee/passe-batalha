import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { BossBattle } from '@/contexts/BossContext';

export interface BossBattleResult {
  bossId: BossBattle['bossId'];
  startedAt: BossBattle['startedAt'];
  status: 'won' | 'lost';
  name: string;
  detailPath?: string;
}

interface Props {
  results: BossBattleResult[];
  showOutcome?: boolean;
}

export function BossBattleResults({ results, showOutcome = true }: Props) {
  return (
    <ul aria-label={showOutcome ? 'Batalhas concluídas' : 'Batalhas perdidas'} className="space-y-2">
      {results.map(result => {
        const date = result.startedAt ? new Date(result.startedAt) : null;
        const description = date && !Number.isNaN(date.getTime())
          ? 'Iniciada em ' + date.toLocaleDateString('pt-BR')
          : 'Data de início indisponível';
        const content = (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="break-words font-semibold">{result.name}</p>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
            {showOutcome && (
              <Badge variant={result.status === 'won' ? 'success' : 'destructive'}>
                {result.status === 'won' ? 'Vitória' : 'Derrota'}
              </Badge>
            )}
          </div>
        );

        return (
          <li key={result.bossId}>
            {result.detailPath ? (
              <Card asChild variant="interactive">
                <Link to={result.detailPath}>{content}</Link>
              </Card>
            ) : <Card>{content}</Card>}
          </li>
        );
      })}
    </ul>
  );
}
