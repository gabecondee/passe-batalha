import { useEffect, useId, useState, type ComponentProps, type FormEvent } from 'react';
import { CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, INVESTMENT_CATEGORIES, getCategoryDef, type Transaction, type TransactionType } from '@/types/finance';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { SegmentedControl } from '@/components/layout/SegmentedControl';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button, buttonVariants } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AddTransactionDialogProps {
  type: TransactionType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd?: (transaction: Omit<Transaction, 'id' | 'date'> & { date?: Date }) => void;
  initial?: Transaction;
  onUpdate?: (id: string, updates: Partial<Transaction>) => void;
  onDelete?: (id: string) => void;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

type FieldErrors = Partial<Record<'description' | 'category' | 'date' | 'amount', string>>;

const typeOptions: { value: TransactionType; label: string }[] = [
  { value: 'income', label: 'Entrada' },
  { value: 'expense', label: 'Saída' },
  { value: 'investment', label: 'Investimento' },
];
const categoriesByType = {
  income: INCOME_CATEGORIES,
  expense: EXPENSE_CATEGORIES,
  investment: INVESTMENT_CATEGORIES,
};
const amountFormat = new Intl.NumberFormat('pt-BR', {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 20,
});

function readAmount(input: string) {
  const normalized = input.trim().replace(',', '.');
  const value = /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized) ? Number(normalized) : NaN;
  const fraction = normalized.split('.')[1] ?? '';
  return { value, decimalPlaces: fraction.replace(/0+$/, '').length };
}

export function AddTransactionDialog({
  type: defaultType, open, onOpenChange, onAdd, initial, onUpdate, onDelete, onCloseAutoFocus,
}: AddTransactionDialogProps) {
  const formId = useId();
  const [type, setType] = useState(defaultType);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState<Date>();
  const [dateOpen, setDateOpen] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (!open) return;
    setType(initial?.type ?? defaultType);
    setDescription(initial?.description ?? '');
    setCategory(initial && getCategoryDef(initial.type, initial.category) ? initial.category : '');
    setAmount(initial ? amountFormat.format(initial.amount) : '');
    setDate(initial ? new Date(initial.date) : new Date());
    setDateOpen(false);
    setErrors({});
  }, [open, initial, defaultType]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { value: parsedAmount, decimalPlaces } = readAmount(amount);
    const nextErrors: FieldErrors = {};
    if (!description.trim()) nextErrors.description = 'Informe a descrição.';
    if (!category) nextErrors.category = 'Selecione uma categoria.';
    if (!date) nextErrors.date = 'Selecione a data.';
    if (!Number.isFinite(parsedAmount) || parsedAmount < 0.01) {
      nextErrors.amount = 'Informe um valor a partir de R$ 0,01.';
    } else if (decimalPlaces > 2) {
      nextErrors.amount = 'Informe um valor com até duas casas decimais.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !date) return;

    const values = { description: description.trim(), category, subcategory: category, amount: parsedAmount, date };
    if (initial && onUpdate) {
      onUpdate(initial.id, values);
    } else if (onAdd) {
      onAdd({ type, ...values });
    }
    onOpenChange(false);
  }

  function clearError(field: keyof FieldErrors) {
    setErrors(previous => previous[field] ? { ...previous, [field]: undefined } : previous);
  }

  return (
    <ResponsiveDialog
      title={initial ? 'Editar lançamento' : 'Registrar lançamento'}
      description="Informe a descrição, a categoria, a data e o valor do lançamento."
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={onCloseAutoFocus}
      closeLabel="Cancelar"
      scrollBody
      actions={
        <>
          {initial && onDelete && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="ghost" className="text-destructive hover:text-destructive">
                  Excluir
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Excluir este lançamento?</AlertDialogTitle>
                  <AlertDialogDescription>O lançamento “{initial.description}” será excluído.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction className={buttonVariants({ variant: 'destructive' })} onClick={() => {
                    onDelete(initial.id);
                    onOpenChange(false);
                  }}>
                    Excluir lançamento
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          <Button type="submit" form={formId}>{initial ? 'Salvar alterações' : 'Registrar lançamento'}</Button>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-4" noValidate>
        {!initial && (
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold">Tipo de lançamento</legend>
            <div className="flex justify-center">
              <SegmentedControl label="Tipo de lançamento" options={typeOptions} value={type} onChange={next => {
                setType(next);
                setCategory('');
                clearError('category');
              }} />
            </div>
          </fieldset>
        )}

        <FormField label="Descrição" error={errors.description}>
          {props => <Input {...props} value={description} onChange={event => {
            setDescription(event.target.value);
            clearError('description');
          }} required />}
        </FormField>

        <FormField label="Categoria" error={errors.category}>
          {props => (
            <Select value={category} required onValueChange={next => {
              setCategory(next);
              clearError('category');
            }}>
              <SelectTrigger {...props}><SelectValue placeholder="Selecione a categoria" /></SelectTrigger>
              <SelectContent>
                {categoriesByType[type].map(item => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </FormField>

        <FormField label="Data" error={errors.date}>
          {props => (
            <Popover open={dateOpen} onOpenChange={setDateOpen}>
              <PopoverTrigger asChild>
                <Button {...props} type="button" variant="outline" className="w-full justify-between"
                  aria-labelledby={`${props['aria-labelledby']} ${props.id}-value`}>
                  <span id={`${props.id}-value`}>{date ? format(date, 'dd/MM/yyyy') : 'Selecione a data'}</span>
                  <CalendarDays aria-hidden="true" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  touchTargets
                  captionLayout="dropdown-buttons"
                  fromYear={2020}
                  toYear={new Date().getFullYear() + 1}
                  selected={date}
                  onSelect={selected => {
                    if (selected) {
                      setDate(selected);
                      clearError('date');
                    }
                    setDateOpen(false);
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          )}
        </FormField>

        <FormField label="Valor (R$)" error={errors.amount}>
          {props => (
            <Input {...props} name="amount" inputMode="decimal" value={amount} required
              onChange={event => {
                setAmount(event.target.value);
                clearError('amount');
              }}
              onBlur={() => {
                const { value, decimalPlaces } = readAmount(amount);
                if (Number.isFinite(value) && decimalPlaces <= 2) setAmount(amountFormat.format(value));
              }}
            />
          )}
        </FormField>
      </form>
    </ResponsiveDialog>
  );
}
