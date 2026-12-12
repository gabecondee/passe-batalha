import { Camera, UserRound } from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { toast } from 'sonner';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { ProfileFields, type ProfileFieldValues } from '@/components/settings/ProfileFields';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useGame } from '@/contexts/GameContext';
import { supabase } from '@/integrations/supabase/client';
import { compressProfileImage } from '@/lib/profileImage';

const initialValues: ProfileFieldValues = {
  name: '',
  klass: 'warrior',
  birthDate: '',
  weight: '',
  height: '',
  gender: '',
};

export default function ProfileSettings() {
  const { user, updateAvatar, refreshProfile } = useGame();
  const fileInput = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState(initialValues);
  const [saving, setSaving] = useState(false);
  const [photoAction, setPhotoAction] = useState<'replace' | 'remove' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfileFromDB() {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) return;

        const { data: profile } = await supabase
          .from('profiles')
          .select('name, class, birth_date, weight, height, gender')
          .eq('id', authUser.id)
          .maybeSingle();

        if (profile) {
          setValues(previous => ({
            name: profile.name || previous.name,
            klass: profile.class || previous.klass,
            birthDate: profile.birth_date?.slice(0, 10) || previous.birthDate,
            weight: profile.weight == null ? previous.weight : String(profile.weight),
            height: profile.height == null ? previous.height : String(profile.height),
            gender: profile.gender || previous.gender,
          }));
        }
      } catch (error) {
        console.error('Erro ao carregar perfil do banco:', error);
      } finally {
        setLoading(false);
      }
    }

    void loadProfileFromDB();
  }, []);

  async function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error('Selecione um arquivo de imagem.');
    if (file.size > 10 * 1024 * 1024) return toast.error('A imagem deve ter até 10 MB.');

    setPhotoAction('replace');
    try {
      const compressed = await compressProfileImage(file);
      await updateAvatar(compressed);
    } catch {
      toast.error('Não foi possível salvar a foto. Tente novamente.');
    } finally {
      setPhotoAction(null);
    }
  }

  async function removePhoto() {
    setPhotoAction('remove');
    try {
      await updateAvatar(null);
    } catch {
      toast.error('Não foi possível remover a foto. Tente novamente.');
    } finally {
      setPhotoAction(null);
    }
  }

  async function save() {
    const { name, klass, birthDate, weight, height, gender } = values;
    const { data: { user: authUser } } = await supabase.auth.getUser();
    if (!authUser) {
      toast.error('Entre na sua conta para salvar as alterações.');
      return;
    }

    setSaving(true);

    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          name: name.trim() || null,
          class: klass || null,
          birth_date: birthDate.trim() ? birthDate : null,
          weight: weight.trim() ? parseFloat(weight) : null,
          height: height.trim() ? parseFloat(height) : null,
          gender: gender || null,
        })
        .eq('id', authUser.id);

      if (error) {
        console.error('Erro ao salvar perfil no Supabase:', error);
        toast.error('Não foi possível salvar as alterações. Tente novamente.');
        return;
      }

      if (name.trim()) localStorage.setItem('user_name', name.trim());
      if (klass) localStorage.setItem('user_class', klass);

      await refreshProfile();
      toast.success('Alterações salvas.');
    } catch (error) {
      console.error('Erro inesperado:', error);
      toast.error('Não foi possível salvar as alterações. Tente novamente.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
        <PageHeader title="Editar perfil" backTo="/profile" />

        <Card className="flex flex-col items-center gap-3 p-4 md:p-4">
          <Avatar className="size-24">
            <AvatarImage src={user.avatar} alt={`Foto de ${user.name}`} />
            <AvatarFallback><UserRound aria-hidden="true" /></AvatarFallback>
          </Avatar>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button type="button" variant="outline" loading={photoAction === 'replace'} disabled={photoAction === 'remove'}
              onClick={() => fileInput.current?.click()}>
              {photoAction !== 'replace' && <Camera aria-hidden="true" />} Alterar foto
            </Button>
            <Button type="button" variant="ghost" className="text-destructive hover:text-destructive"
              loading={photoAction === 'remove'} disabled={photoAction === 'replace'} onClick={() => void removePhoto()}>
              Remover foto
            </Button>
          </div>
          <input ref={fileInput} type="file" accept="image/*" onChange={onFile} hidden disabled={photoAction !== null} />
        </Card>

        <Card className="space-y-4">
          {loading ? (
            <PageState state="loading" label="Carregando dados do perfil" />
          ) : (
            <PageState state="content">
              <ProfileFields values={values} onChange={(field, value) => setValues(previous => ({ ...previous, [field]: value }))} />
              <Button type="button" loading={saving} disabled={!values.name.trim()} onClick={() => void save()}
                className="fixed inset-x-4 bottom-20 z-40 mb-[env(safe-area-inset-bottom)] h-13 md:static md:mb-0 md:h-11 md:w-full">
                Salvar alterações
              </Button>
            </PageState>
          )}
        </Card>
      </div>
    </MainLayout>
  );
}
