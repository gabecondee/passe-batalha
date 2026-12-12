import { useId, useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { AREA_CONFIG, AREA_IDS } from '@/lib/areaConfig';
import type { AttributeType } from '@/types/game';

interface AddSkillDialogProps {
  initialArea?: AttributeType;
  onAddSkill: (skill: { name: string; description: string; icon: string; attribute: AttributeType }) => void;
}

const defaultDescriptions: Record<AttributeType, string> = {
  physical: 'Habilidade de Físico',
  mental: 'Habilidade de Mental',
  spiritual: 'Habilidade de Espiritual',
  professional: 'Habilidade de Profissional',
  financial: 'Habilidade de Financeiro',
};

const suggestedIcons = [
  { value: '⚔️', label: 'Espadas' },
  { value: '🥋', label: 'Quimono' },
  { value: '🏃', label: 'Corrida' },
  { value: '🎯', label: 'Alvo' },
  { value: '📖', label: 'Livro' },
  { value: '💡', label: 'Lâmpada' },
  { value: '🎨', label: 'Paleta de pintura' },
  { value: '🎵', label: 'Nota musical' },
  { value: '🧘', label: 'Meditação' },
  { value: '💻', label: 'Computador' },
  { value: '📊', label: 'Gráfico' },
  { value: '🌟', label: 'Estrela' },
  { value: '🔥', label: 'Fogo' },
  { value: '💎', label: 'Diamante' },
  { value: '🏆', label: 'Troféu' },
  { value: '🎮', label: 'Controle de videogame' },
];
const defaultIcon = suggestedIcons[0].value;

export function AddSkillDialog({ initialArea, onAddSkill }: AddSkillDialogProps) {
  const formId = useId();
  const [open, setOpen] = useState(false);
  const [area, setArea] = useState(initialArea);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState(defaultIcon);
  const [showNameError, setShowNameError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !area) return;

    onAddSkill({
      name: name.trim(),
      description: description.trim() || defaultDescriptions[area],
      icon,
      attribute: area,
    });

    setName('');
    setDescription('');
    setIcon(defaultIcon);
    setArea(initialArea);
    setShowNameError(false);
    setOpen(false);
  }

  return (
    <ResponsiveDialog
      title="Nova habilidade"
      open={open}
      onOpenChange={setOpen}
      closeLabel="Cancelar"
      trigger={
        <Button type="button" size="lg" className="fixed inset-x-4 bottom-16 z-40 mb-[env(safe-area-inset-bottom)] md:static md:mb-0 md:h-11">
          <Plus aria-hidden="true" />
          Criar habilidade
        </Button>
      }
      actions={<Button type="submit" form={formId} disabled={!name.trim() || !area}>Criar habilidade</Button>}
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Nome da habilidade" error={showNameError && !name.trim() ? 'Informe o nome da habilidade.' : undefined}>
          {field => <Input {...field} value={name} onChange={event => setName(event.target.value)} onBlur={() => setShowNameError(true)} required />}
        </FormField>

        <FormField label="Área">
          {field => (
            <Select required value={area ?? ''} onValueChange={value => setArea(AREA_IDS.find(id => id === value))}>
              <SelectTrigger {...field}><SelectValue placeholder="Selecione uma área" /></SelectTrigger>
              <SelectContent>
                {AREA_IDS.map(id => <SelectItem key={id} value={id}>{AREA_CONFIG[id].label}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </FormField>

        <FormField label="Descrição" optional>
          {field => <Textarea {...field} value={description} onChange={event => setDescription(event.target.value)} rows={2} />}
        </FormField>

        <FormField label="Ícone">
          {field => (
            <ToggleGroup {...field} type="single" className="flex flex-wrap gap-2" value={icon} onValueChange={value => { if (value) setIcon(value); }}>
              {suggestedIcons.map(option => (
                <ToggleGroupItem key={option.value} value={option.value} aria-label={option.label}>
                  <span aria-hidden="true">{option.value}</span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
        </FormField>
      </form>
    </ResponsiveDialog>
  );
}
