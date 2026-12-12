import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FilterChipsProps<Value extends string> {
  label: string;
  options: readonly { value: Value; label: string; disabled?: boolean }[];
  value: readonly Value[];
  onChange: (value: Value[]) => void;
}

export function FilterChips<Value extends string>({ label, options, value, onChange }: FilterChipsProps<Value>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(option => {
        const selected = value.includes(option.value);
        return (
          <Button
            key={option.value}
            type="button"
            variant="outline"
            className={cn('rounded-full', selected && 'bg-primary/10 text-foreground hover:bg-primary/20')}
            aria-pressed={selected}
            disabled={option.disabled}
            onClick={() => onChange(selected ? value.filter(item => item !== option.value) : [...value, option.value])}
          >
            {selected && <Check aria-hidden="true" />}
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}
