import { useEffect, useState, type ComponentProps } from 'react';
import { Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { NumberStepper } from '@/components/layout/NumberStepper';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';

export interface FoodEntry {
  id: string;
  time?: string;
  name: string;
  quantity: string;
  kcal: number;
  carbs: number;
  protein: number;
  fat: number;
}

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSave: (food: Omit<FoodEntry, 'id'>) => void;
  initial?: FoodEntry;
  onDelete?: (trigger: HTMLButtonElement) => void;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

const empty = { time: '', name: '', quantity: '1', kcal: 0, carbs: 0, protein: 0, fat: 0 };

const nutritionFields = [
  { key: 'kcal', label: 'Energia (kcal)', max: 5000, step: 10 },
  { key: 'carbs', label: 'Carboidratos (g)', max: 1000, step: 1 },
  { key: 'protein', label: 'Proteínas (g)', max: 1000, step: 1 },
  { key: 'fat', label: 'Gorduras (g)', max: 1000, step: 1 },
] as const;

function parseBoundedAmount(value: string, max: number) {
  const amount = Number(value);
  return Number.isFinite(amount) ? Math.min(max, Math.max(0, amount)) : undefined;
}

function formatAdjustment(value: number) {
  return String(Number(value.toFixed(1)));
}

export function FoodDialog({ open, onOpenChange, onSave, initial, onDelete, onCloseAutoFocus }: Props) {
  const [form, setForm] = useState<Omit<FoodEntry, 'id'>>(empty);
  const [quantityNum, setQuantityNum] = useState<number>(1);
  const [description, setDescription] = useState('');
  const [aiQuantity, setAiQuantity] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (open) {
      if (initial) {
        const { id, ...rest } = initial;
        setForm(rest);
        const parsed = Number(String(initial.quantity || '').replace(/[^0-9.]/g, ''));
        setQuantityNum(!isNaN(parsed) ? parsed : 1);
      } else {
        setForm(empty);
        setQuantityNum(1);
      }
      setDescription('');
      setAiQuantity('');
    }
  }, [open, initial]);

  const estimateWithAI = async () => {
    const q = description.trim();
    if (q.length < 2) {
      toast.error('Descreva o alimento primeiro');
      return;
    }
    setAiLoading(true);
    try {
      const fullDescription = aiQuantity.trim() ? `${q} - ${aiQuantity.trim()}` : q;
      const { data, error } = await supabase.functions.invoke('estimate-nutrition', {
        body: { description: fullDescription },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      const rawQty = data.quantity || aiQuantity.trim() || '1';
      const parsedQty = Number(String(rawQty).replace(/[^0-9.]/g, ''));
      if (!isNaN(parsedQty)) {
        setQuantityNum(parsedQty);
      }

      setForm((f) => ({
        ...f,
        name: data.name || q,
        quantity: String(!isNaN(parsedQty) ? parsedQty : '1'),
        kcal: Math.max(0, Number(data.kcal) || 0),
        carbs: Math.max(0, Number(data.carbs) || 0),
        protein: Math.max(0, Number(data.protein) || 0),
        fat: Math.max(0, Number(data.fat) || 0),
      }));
      toast.success('Estimativa de IA aplicada');
    } catch (e: unknown) {
      toast.error(e instanceof Error && e.message ? e.message : 'Falha ao estimar com IA');
    } finally {
      setAiLoading(false);
    }
  };

  const update = <K extends keyof Omit<FoodEntry, 'id'>>(k: K, v: Omit<FoodEntry, 'id'>[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.name.trim()) return;
    onSave({ ...form, name: form.name.trim(), quantity: String(quantityNum) });
    onOpenChange(false);
  };

  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={onCloseAutoFocus}
      title={initial ? 'Editar alimento' : 'Registrar alimento'}
      closeLabel="Cancelar"
      scrollBody
      actions={<Button type="button" onClick={submit} disabled={!form.name.trim()}>Salvar alimento</Button>}
    >
      <div className="space-y-4">
        <Card className="space-y-3">
          <FormField label="Descreva o alimento">
            {field => (
              <Input {...field} value={description} onChange={event => setDescription(event.target.value)}
                placeholder="Ex.: 2 ovos cozidos" />
            )}
          </FormField>
          <FormField label="Quantidade para estimativa" optional>
            {field => (
              <Input {...field} value={aiQuantity} onChange={event => setAiQuantity(event.target.value)}
                placeholder="Ex.: 150 g" />
            )}
          </FormField>
          <Button type="button" variant="outline" onClick={estimateWithAI} loading={aiLoading}
            disabled={description.trim().length < 2}>
            <Sparkles aria-hidden="true" />
            Estimar com IA
          </Button>
        </Card>
        <fieldset className="space-y-3">
          <legend className="mb-2 text-base font-bold">Dados nutricionais</legend>
          <FormField label="Alimento">
            {field => (
              <Input {...field} value={form.name} onChange={event => update('name', event.target.value)}
                placeholder="Ex.: Ovo" />
            )}
          </FormField>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <NumberStepper
              editable label="Quantidade" value={String(quantityNum)} min={0} max={5000} inputStep={1}
              parseAdjustmentValue={Number} formatAdjustmentValue={formatAdjustment}
              onChange={value => {
                const amount = parseBoundedAmount(value, 5000);
                if (amount === undefined) return;
                setQuantityNum(amount);
                update('quantity', String(amount));
              }}
            />
            {nutritionFields.map(({ key, label, max, step }) => (
              <NumberStepper
                key={key}
                editable label={label} value={String(form[key])} min={0} max={max} step={step} inputStep={1}
                parseAdjustmentValue={Number} formatAdjustmentValue={formatAdjustment}
                onChange={value => {
                  const amount = parseBoundedAmount(value, max);
                  if (amount !== undefined) update(key, amount);
                }}
              />
            ))}
          </div>
        </fieldset>
        {onDelete && (
          <Button type="button" variant="ghost" className="text-destructive hover:text-destructive"
            onClick={event => onDelete(event.currentTarget)}>
            Excluir alimento
          </Button>
        )}
      </div>
    </ResponsiveDialog>
  );
}
