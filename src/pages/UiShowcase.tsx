import { CircleAlert, Plus } from 'lucide-react';
import { useState } from 'react';
import mascot from '@/assets/hakim-mascot.webp';
import { AreaBadge } from '@/components/game/AreaBadge';
import { AreaIcon } from '@/components/game/AreaIcon';
import { DifficultyPips } from '@/components/game/DifficultyPips';
import { LevelBadge } from '@/components/game/LevelBadge';
import { ReorderButton } from '@/components/game/ReorderButton';
import { StatTile } from '@/components/game/StatTile';
import { XpBar } from '@/components/game/XpBar';
import { EmptyState } from '@/components/layout/EmptyState';
import { ErrorState } from '@/components/layout/ErrorState';
import { FilterChips } from '@/components/layout/FilterChips';
import { NumberStepper } from '@/components/layout/NumberStepper';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { SegmentedControl } from '@/components/layout/SegmentedControl';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Slider } from '@/components/ui/slider';
import { toast } from '@/components/ui/sonner';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { AREA_IDS } from '@/lib/areaConfig';

const FILTERS = [
  { value: 'daily', label: 'Diárias' },
  { value: 'weekly', label: 'Semanais' },
  { value: 'archived', label: 'Arquivadas', disabled: true },
] as const;

const STATUSES = [
  { value: 'active', label: 'Ativas' },
  { value: 'complete', label: 'Concluídas' },
] as const;

const BUTTONS = [
  { variant: 'default', label: 'Criar missão' },
  { variant: 'secondary', label: 'Ver histórico' },
  { variant: 'outline', label: 'Editar missão' },
  { variant: 'ghost', label: 'Cancelar' },
  { variant: 'destructive', label: 'Excluir missão' },
] as const;

function Fields() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <FormField label="Nome da missão" hint="Use um nome curto.">
        {(props) => <Input {...props} placeholder="Caminhar no parque" />}
      </FormField>
      <FormField label="Nome da nova missão" error="Informe o nome da missão.">
        {(props) => <Input {...props} />}
      </FormField>
      <FormField label="Meta já definida">{(props) => <Input {...props} value="Caminhar" disabled />}</FormField>
      <FormField label="Observações" optional>{(props) => <Textarea {...props} />}</FormField>
      <FormField label="Observações da turma" error="Revise o texto.">{(props) => <Textarea {...props} />}</FormField>
      <FormField label="Descrição arquivada">{(props) => <Textarea {...props} disabled />}</FormField>
      <FormField label="Área">
        {(props) => <Select>
          <SelectTrigger {...props}><SelectValue placeholder="Escolher área" /></SelectTrigger>
          <SelectContent><SelectItem value="physical">Física</SelectItem><SelectItem value="mental">Mental</SelectItem></SelectContent>
        </Select>}
      </FormField>
      <FormField label="Área principal" error="Escolha uma área.">
        {(props) => <Select>
          <SelectTrigger {...props}><SelectValue placeholder="Escolher área" /></SelectTrigger>
          <SelectContent><SelectItem value="financial">Financeira</SelectItem></SelectContent>
        </Select>}
      </FormField>
      <FormField label="Área arquivada">
        {(props) => <Select disabled><SelectTrigger {...props}><SelectValue placeholder="Sem área" /></SelectTrigger><SelectContent><SelectItem value="mental">Mental</SelectItem></SelectContent></Select>}
      </FormField>
      <FormField label="Revisar missão">{(props) => <Checkbox {...props} />}</FormField>
      <FormField label="Revisão concluída">{(props) => <Checkbox {...props} defaultChecked />}</FormField>
      <FormField label="Revisão parcial" error="Revise todos os itens.">{(props) => <Checkbox {...props} checked="indeterminate" />}</FormField>
      <FormField label="Revisão bloqueada">{(props) => <Checkbox {...props} disabled />}</FormField>
      <FormField label="Lembretes">{(props) => <Switch {...props} />}</FormField>
      <FormField label="Alertas do calendário">{(props) => <Switch {...props} defaultChecked />}</FormField>
      <FormField label="Alertas bloqueados">{(props) => <Switch {...props} disabled />}</FormField>
      <FormField label="Alertas obrigatórios" error="Ative os alertas.">{(props) => <Switch {...props} />}</FormField>
      <FormField label="Esforço">{props => <Slider {...props} defaultValue={[30]} />}</FormField>
      <FormField label="Esforço registrado">{props => <Slider {...props} defaultValue={[30]} disabled />}</FormField>
      <FormField label="Esforço da sessão" error="Revise o esforço informado.">{props => <Slider {...props} defaultValue={[30]} />}</FormField>
    </div>
  );
}

function Primitives() {
  return (
    <>
      <PageSection title="Botões" description="Use Tab para conferir o foco dos controles.">
        <div className="flex flex-wrap items-center gap-2">
          {BUTTONS.map(({ variant, label }) => <Button key={variant} variant={variant}>{label}</Button>)}
          <Button size="sm" variant="outline" className="hidden md:inline-flex">Ver detalhes</Button>
          <Button size="lg" variant="outline">Iniciar missão</Button>
          <Button size="icon" variant="outline" aria-label="Adicionar missão"><Plus aria-hidden="true" /></Button>
          <Button disabled>Salvar alterações</Button>
          <Button loading>Salvar missão</Button>
        </div>
      </PageSection>
      <PageSection title="Campos"><Fields /></PageSection>
      <PageSection title="Superfícies e indicadores">
        <div className="grid gap-4 md:grid-cols-2">
          <Card><CardHeader><CardTitle>Missão em andamento</CardTitle></CardHeader><CardContent>Faça uma caminhada de 20 minutos.</CardContent><CardFooter><Badge variant="neutral">Hoje</Badge></CardFooter></Card>
          <Card variant="interactive" asChild><a href="#estados">Ver estados da página</a></Card>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">Planejada</Badge>
          <Badge variant="primary">Prioritária</Badge>
          <Badge variant="success">Concluída</Badge>
          <Badge variant="warning"><CircleAlert aria-hidden="true" className="size-4" />Prazo próximo</Badge>
          <Badge variant="destructive">Expirada</Badge>
          <Separator orientation="vertical" decorative={false} />
          <Avatar><AvatarImage src={mascot} alt="Hakim" /><AvatarFallback>H</AvatarFallback></Avatar>
          <Avatar aria-label="Avatar de Ana" role="img"><AvatarFallback>AC</AvatarFallback></Avatar>
        </div>
        <Separator decorative={false} />
        <div className="grid gap-3 md:grid-cols-2">
          <Progress value={65} aria-label="Progresso parcial" />
          <Progress value={100} aria-label="Progresso concluído" />
          <Progress value={null} aria-label="Progresso indeterminado" />
          <Skeleton className="h-4 w-24" />
        </div>
        <ToggleGroup type="multiple" defaultValue={['email']} aria-label="Canais de notificação">
          <ToggleGroupItem value="email">E-mail</ToggleGroupItem>
          <ToggleGroupItem value="calendar">Calendário</ToggleGroupItem>
          <ToggleGroupItem value="sms" disabled>SMS</ToggleGroupItem>
        </ToggleGroup>
      </PageSection>
      <PageSection title="Sobreposições">
        <div className="flex flex-wrap gap-2">
          <Dialog><DialogTrigger asChild><Button variant="outline">Abrir diálogo</Button></DialogTrigger>
            <DialogContent><DialogTitle>Detalhes da missão</DialogTitle><DialogDescription>Consulte sua próxima ação.</DialogDescription></DialogContent>
          </Dialog>
          <Drawer><DrawerTrigger asChild><Button variant="outline">Abrir painel</Button></DrawerTrigger>
            <DrawerContent><DrawerTitle>Próximas ações</DrawerTitle><DrawerDescription>Escolha uma missão.</DrawerDescription></DrawerContent>
          </Drawer>
          <ResponsiveDialog title="Detalhes da missão" description="O painel acompanha a largura da tela."
            trigger={<Button variant="outline">Abrir diálogo responsivo</Button>}>
            <p>Faça uma caminhada de 20 minutos.</p>
          </ResponsiveDialog>
        </div>
      </PageSection>
    </>
  );
}

function GamePieces() {
  const [reordering, setReordering] = useState(false);
  return (
    <PageSection title="Peças de jogo">
      <div className="flex flex-wrap items-center gap-3">
        {AREA_IDS.map(area => <AreaBadge key={area} area={area} />)}
        <AreaBadge area="other" />
        <AreaIcon area="physical" />
      </div>
      <div className="flex flex-wrap gap-3">
        {[1, 2, 3, 4, 5].map(level => <DifficultyPips key={level} level={level} />)}
      </div>
      <LevelBadge level={7} />
      <XpBar level={7} currentXp={340} targetXp={500} />
      <StatTile label="Missões ativas" value={2} />
      <ReorderButton reordering={reordering} onClick={() => setReordering(value => !value)} />
    </PageSection>
  );
}

function LayoutExamples() {
  const [amount, setAmount] = useState(2);
  const [filters, setFilters] = useState<('daily' | 'weekly' | 'archived')[]>(['daily']);
  const [status, setStatus] = useState<'active' | 'complete'>('active');
  const retry = () => toast.info('Atualização solicitada');

  return (
    <>
      <div id="estados">
        <PageSection title="Estados da página">
          <PageState state="loading" label="Carregando missões" />
          <PageState state="empty" title="Você ainda não tem missões" description="Crie a primeira para começar."
            action={<Button variant="outline" onClick={() => toast.info('Criação de missão')}>Criar a primeira missão</Button>} />
          <PageState state="error" title="Não foi possível carregar as missões" onRetry={retry} />
          <PageState state="content"><Card>Você tem duas missões ativas.</Card></PageState>
          <EmptyState title="Sem ações para hoje" />
          <ErrorState title="Não foi possível atualizar a lista" description="Verifique a conexão e tente novamente." onRetry={retry} />
        </PageSection>
      </div>
      <PageSection title="Filtros e quantidades">
        <NumberStepper label="Distância" value={amount} onChange={setAmount} min={0} max={10} step={0.5} unit="km" />
        <FilterChips label="Frequência" options={FILTERS} value={filters} onChange={setFilters} />
        <SegmentedControl<'active' | 'complete'> label="Situação da missão" options={STATUSES} value={status} onChange={setStatus} />
      </PageSection>
    </>
  );
}

export default function UiShowcase() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-6 md:px-6">
      <PageHeader title="Catálogo de componentes" description="Primitivas, peças de jogo e estados." backTo="/"
        actions={<Button type="button" variant="outline" onClick={() => toast.success('Missão salva')}>Testar notificação</Button>} />
      <Primitives />
      <GamePieces />
      <LayoutExamples />
    </main>
  );
}
