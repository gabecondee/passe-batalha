import { fireEvent, render, screen } from '@testing-library/react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

it('renderiza componentes do cartão e preserva o link do cartão interativo', () => {
  render(<>
    <Card><CardHeader><CardTitle>Missão</CardTitle></CardHeader><CardContent>Frase</CardContent><CardFooter>Rodapé</CardFooter></Card>
    <Card variant="interactive" asChild><a href="/missions">Ver missões</a></Card>
  </>);
  expect(screen.getByRole('heading', { name: 'Missão' })).toBeInTheDocument();
  expect(screen.getByText('Frase')).toBeInTheDocument();
  expect(screen.getByText('Rodapé')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Ver missões' })).toHaveAttribute('href', '/missions');
});

it('renderiza a variante de alerta com texto legível', () => {
  render(<Badge variant="warning">Prazo próximo</Badge>);
  expect(screen.getByText('Prazo próximo')).toHaveClass('text-warning');
});

it('expõe o valor e o total do progresso', () => {
  render(<Progress aria-label="Progresso" value={340} max={500} />);
  const bar = screen.getByRole('progressbar', { name: 'Progresso' });
  expect(bar).toHaveAttribute('aria-valuenow', '340');
  expect(bar).toHaveAttribute('aria-valuemax', '500');
});

it('oculta o esqueleto decorativo das tecnologias assistivas', () => {
  render(<Skeleton data-testid="skeleton" className="h-12" />);
  const skeleton = screen.getByTestId('skeleton');
  expect(skeleton).toHaveAttribute('aria-hidden', 'true');
  expect(skeleton).toHaveClass('h-12');
});

it('reflete o estado do interruptor e respeita a desabilitação', () => {
  const change = vi.fn();
  render(<><Switch aria-label="Lembretes" onCheckedChange={change} /><Switch aria-label="Alertas" disabled /></>);
  fireEvent.click(screen.getByRole('switch', { name: 'Lembretes' }));
  expect(screen.getByRole('switch', { name: 'Lembretes' })).toBeChecked();
  expect(change).toHaveBeenCalledWith(true);
  expect(screen.getByRole('switch', { name: 'Alertas' })).toBeDisabled();
});

it('expõe o separador semântico e oculta o decorativo', () => {
  render(<><Separator decorative={false} orientation="vertical" /><Separator /></>);
  expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
});

it('mostra o fallback do avatar', () => {
  render(<Avatar role="img" aria-label="Ana Costa"><AvatarFallback>AC</AvatarFallback></Avatar>);
  expect(screen.getByRole('img', { name: 'Ana Costa' })).toHaveTextContent('AC');
});

it('abre o painel com nome e descrição acessíveis', () => {
  render(<Drawer>
    <DrawerTrigger>Abrir painel</DrawerTrigger>
    <DrawerContent><DrawerTitle>Detalhes</DrawerTitle><DrawerDescription>Informações da missão</DrawerDescription></DrawerContent>
  </Drawer>);
  fireEvent.click(screen.getByRole('button', { name: 'Abrir painel' }));
  expect(screen.getByRole('dialog', { name: 'Detalhes' })).toHaveAccessibleDescription('Informações da missão');
});

it('permite alternar itens e expõe o estado pressionado', () => {
  render(<ToggleGroup type="multiple" defaultValue={['one']} aria-label="Áreas">
    <ToggleGroupItem value="one">Física</ToggleGroupItem><ToggleGroupItem value="two">Mental</ToggleGroupItem>
  </ToggleGroup>);
  fireEvent.click(screen.getByRole('button', { name: 'Mental', pressed: false }));
  expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(2);
});

it('associa rótulo, ajuda e erro ao controle', () => {
  render(<FormField label="Nome" optional hint="Use um nome curto." error="Preencha o campo.">{props => <Input {...props} />}</FormField>);
  const input = screen.getByRole('textbox', { name: 'Nome (opcional)' });
  expect(input).toHaveAccessibleDescription('Use um nome curto. Preencha o campo.');
  expect(input).toBeInvalid();
});

it('preserva o nome do botão em carregamento e bloqueia a ação', () => {
  const action = vi.fn();
  render(<Button loading onClick={action}>Salvar missão</Button>);
  const button = screen.getByRole('button', { name: 'Salvar missão' });
  expect(button).toBeDisabled();
  expect(button).toHaveAttribute('aria-busy', 'true');
  fireEvent.click(button);
  expect(action).not.toHaveBeenCalled();
});

it('mantém o link durante o carregamento e bloqueia seu clique', () => {
  const action = vi.fn();
  render(<Button asChild loading><a href="#next" onClick={action}>Abrir missão</a></Button>);
  const link = screen.getByRole('link', { name: 'Abrir missão' });
  expect(link).toHaveAttribute('aria-disabled', 'true');
  expect(fireEvent.click(link)).toBe(false);
  expect(action).not.toHaveBeenCalled();
});

it('liga o texto de erro e o rótulo ao controle do slider', () => {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
  try {
    render(<FormField label="Esforço" error="Revise o valor.">{props => <Slider {...props} defaultValue={[30]} />}</FormField>);
    const slider = screen.getByRole('slider', { name: 'Esforço' });
    expect(slider).toHaveAccessibleDescription('Revise o valor.');
    expect(slider).toBeInvalid();
  } finally {
    vi.unstubAllGlobals();
  }
});
