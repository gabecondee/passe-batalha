import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DoorOpen, Monitor, LogOut, Calendar } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SettingsHeader } from '@/components/settings/SettingsHeader';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { useAuth } from '@/contexts/AuthContext';
import { useSubscriptionStatus } from '@/hooks/useSubscriptionStatus';
import { toast } from 'sonner';

export default function AccountSettings() {
  const navigate = useNavigate();

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      console.error('Erro ao encerrar sessão:', error);
      toast.error('Não foi possível encerrar a sessão. Tente novamente.');
      return;
    }
    toast.success('Sessão encerrada');
    navigate('/', { replace: true });
  };

  const { user } = useAuth();
  const subStatus = useSubscriptionStatus(user?.id);
  const [subData, setSubData] = useState<Tables<'cakto_subscriptions'> | null>(null);

  useEffect(() => {
    setSubData(null);
    if (subStatus !== 'active' || !user) return;
    const userId = user.id;
    let active = true;
    
    async function fetchSubDetails() {
      try {
        const { data, error } = await supabase
          .from('cakto_subscriptions')
          .select('*')
          .eq('user_id', userId)
          .eq('status', 'active')
          .maybeSingle();
        if (error) throw error;
        if (active && data) setSubData(data);
      } catch (error) {
        if (active) console.error('Erro ao carregar dados da assinatura:', error);
      }
    }
    fetchSubDetails();
    return () => { active = false; };
  }, [subStatus, user]);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '--';
    return new Date(dateStr).toLocaleDateString('pt-BR');
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-2xl mx-auto pb-8">
        <SettingsHeader icon={DoorOpen} title="Conta" backTo="/settings" />

        <div className="fantasy-card p-5">
          <h3 className="font-display uppercase tracking-wider text-sm text-primary flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4" /> Dados da Assinatura
          </h3>
          <div className="flex items-center justify-between border border-border/60 rounded-lg p-4 bg-background/50">
            {subStatus === 'checking' ? (
              <p className="text-sm text-muted-foreground animate-pulse">Verificando assinatura...</p>
            ) : subStatus === 'error' ? (
              <p className="text-sm text-destructive">Erro ao carregar dados da assinatura.</p>
            ) : subStatus === 'active' && subData ? (
              <div className="flex w-full justify-between items-center">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-display">Ativação / Renovação</p>
                  <p className="text-sm font-medium text-white">
                    {formatDate(subData.created_at)}
                  </p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-display">Expiração</p>
                  <p className="text-sm font-medium text-amber-400">
                    {formatDate(subData.current_period_end)}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhuma assinatura ativa encontrada.</p>
            )}
          </div>
        </div>

        <div className="fantasy-card p-5">
          <h3 className="font-display uppercase tracking-wider text-sm text-primary flex items-center gap-2 mb-3">
            <Monitor className="w-4 h-4" /> Sessões ativas
          </h3>
          <div className="flex items-center justify-between border border-border/60 rounded-lg p-3">
            <div>
              <p className="text-sm font-display">Este dispositivo</p>
              <p className="text-xs text-muted-foreground">{navigator.userAgent.slice(0, 60)}…</p>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/40 text-emerald-400 font-display uppercase">Ativa</span>
          </div>
        </div>

        <button onClick={signOut} className="fantasy-card w-full p-4 flex items-center gap-4 hover:shadow-[0_0_15px_hsl(var(--primary)/0.25)] transition-shadow">
          <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/40 flex items-center justify-center">
            <LogOut className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <p className="font-display uppercase tracking-wider text-sm">Sair da conta</p>
            <p className="text-xs text-muted-foreground">Encerra sua sessão neste dispositivo</p>
          </div>
        </button>
      </div>
    </MainLayout>
  );
}
