import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

export function useSignOut() {
  const navigate = useNavigate();
  const pending = useRef(false);
  const [signingOut, setSigningOut] = useState(false);

  async function signOut() {
    if (pending.current) return;
    pending.current = true;
    setSigningOut(true);

    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      console.error('Erro ao encerrar sessão:', error);
      toast.error('Não foi possível encerrar a sessão. Tente novamente.');
      return;
    } finally {
      pending.current = false;
      setSigningOut(false);
    }

    toast.success('Sessão encerrada');
    navigate('/', { replace: true });
  }

  return { signOut, signingOut };
}
