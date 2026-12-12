import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface SegmentedControlProps<Value extends string> {
  label: string;
  options: readonly { value: Value; label: string; disabled?: boolean }[];
  value: Value;
  onChange: (value: Value) => void;
}

export function SegmentedControl<Value extends string>({ label, options, value, onChange }: SegmentedControlProps<Value>) {
  return (
    <ToggleGroup
      aria-label={label}
      type="single"
      value={value}
      className="rounded-lg border border-border bg-muted p-1"
      onValueChange={(next) => {
        const option = options.find(item => item.value === next);
        if (option) onChange(option.value);
      }}
    >
      {options.map(option => <ToggleGroupItem key={option.value} value={option.value} disabled={option.disabled}>{option.label}</ToggleGroupItem>)}
    </ToggleGroup>
  );
}
