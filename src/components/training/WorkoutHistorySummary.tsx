import { StatTile } from '@/components/game/StatTile';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { WorkoutHistoryEntry } from '@/hooks/useWorkoutHistory';

export function WorkoutHistorySummary({ entry }: { entry: WorkoutHistoryEntry }) {
  function withTotal(value: number, total: number | null) {
    return value.toLocaleString('pt-BR') + (total === null ? '' : ' de ' + total.toLocaleString('pt-BR'));
  }

  return (
    <div className="space-y-3">
      <Badge variant={entry.status === 'success' ? 'success' : 'warning'}>
        {entry.status === 'success' ? 'Concluído' : 'Encerrado'}
      </Badge>
      <div className="grid grid-cols-3 gap-2">
        <StatTile compact label="Exercícios" value={entry.exercisesDone} formatValue={value => withTotal(value, entry.exercisesTotal)} />
        <StatTile compact label="Séries" value={entry.setsDone} formatValue={value => withTotal(value, entry.setsTotal)} />
        <StatTile compact label="Duração" value={entry.duration} formatValue={value => value.toLocaleString('pt-BR') + ' min'} />
      </div>
      {entry.exercises.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nenhuma série registrada neste treino.</p>
      ) : (
        <ul className="space-y-2">
          {entry.exercises.map((exercise, exerciseIndex) => (
            <li key={exerciseIndex}>
              <Card className="space-y-2 p-3">
                <h3 className="break-words font-bold">{exercise.name}</h3>
                <ul className="space-y-1">
                  {exercise.sets.map((set, index) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      Série {set.index}: {set.reps} rep.{set.weight > 0 && ' · ' + set.weight.toLocaleString('pt-BR') + ' kg'}
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
