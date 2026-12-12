import { Palette } from 'lucide-react';
import { useTheme } from 'next-themes';
import { MainLayout } from '@/components/layout/MainLayout';
import { SettingsHeader } from '@/components/settings/SettingsHeader';
import { Button } from '@/components/ui/button';

const themes = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Escuro' },
  { value: 'system', label: 'Automático' },
] as const;

export default function AppearanceSettings() {
  const { theme, setTheme } = useTheme();

  return (
    <MainLayout>
      <div className="space-y-6 max-w-3xl mx-auto pb-8">
        <SettingsHeader icon={Palette} title="Aparência" backTo="/settings" subtitle="Escolha o tema que combina com a sua jornada." />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Tema">
          {themes.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              variant={theme === value ? 'default' : 'outline'}
              aria-pressed={theme === value}
              onClick={() => setTheme(value)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
