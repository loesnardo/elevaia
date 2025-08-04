import { useRef, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Upload, User } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";

interface AccountDetailsProps {
  state: any;
  dispatch: (action: any) => void;
}

export const AccountDetails: React.FC<AccountDetailsProps> = ({ state, dispatch }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const { user } = useAuth();

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const uploadAvatar = async (file: File) => {
    if (!user) return;

    try {
      setUploadingAvatar(true);
      
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        throw new Error('O arquivo deve ter menos de 5MB');
      }

      const fileExt = file.name.split('.').pop();
      const filePath = `${user.id}/avatar.${fileExt}`;

      // 1. Upload file to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        throw uploadError;
      }

      // 2. Get public URL of the uploaded file
      const { data: urlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);
      
      const publicUrl = urlData.publicUrl;

      // 3. Update the 'avatar_url' in the 'profiles' table
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ 
          avatar_url: publicUrl, 
          updated_at: new Date().toISOString() 
        })
        .eq('id', user.id);

      if (updateError) {
        throw updateError;
      }

      // 4. Update local state
      dispatch({ type: 'UPDATE_FIELD', field: 'avatar', value: publicUrl });
      setAvatarPreview(null);

      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'Foto de perfil atualizada com sucesso!', 
        notificationType: 'success' 
      });

    } catch (error: any) {
      console.error('Erro ao atualizar a foto de perfil:', error);
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: `Erro: ${error.message}`, 
        notificationType: 'error' 
      });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleAvatarChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Show preview immediately
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setAvatarPreview(result);
      };
      reader.readAsDataURL(file);

      // Upload to Supabase
      await uploadAvatar(file);
    }
  };

  const handleSaveProfile = async () => {
    dispatch({ type: 'SET_LOADING', isLoading: true });
    
    try {
      // 1. SEMPRE buscar o usuário atual PRIMEIRO, dentro da função
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      // 2. Cláusula de Guarda: Verifica se há usuário ou erros de autenticação
      if (authError || !user) {
        console.error("Erro de Autenticação:", authError);
        dispatch({ 
          type: 'SHOW_NOTIFICATION', 
          message: 'Não foi possível verificar sua sessão. Por favor, faça login novamente.', 
          notificationType: 'error' 
        });
        return; // Para a execução se nenhum usuário for encontrado
      }

      // 3. Preparar dados para atualização
      const updatedData = {
        name: state.name,
        updated_at: new Date().toISOString()
      };

      // 4. Prosseguir com a atualização APENAS se um usuário foi encontrado
      const { data, error: updateError } = await supabase
        .from('profiles')
        .update(updatedData)
        .eq('id', user.id) // Usa o ID do usuário que acabamos de confirmar
        .select() // .select() é bom para retornar os dados atualizados
        .single();

      // 5. Lidar com possíveis erros na atualização
      if (updateError) {
        throw updateError; // Lança o erro para ser pego pelo bloco catch
      }

      // 6. Lidar com o sucesso
      console.log("Perfil atualizado com sucesso:", data);
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'Perfil atualizado com sucesso!', 
        notificationType: 'success' 
      });

    } catch (error) {
      console.error("Erro na operação de atualização de perfil:", error);
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: `Erro ao atualizar o perfil: ${error.message}`, 
        notificationType: 'error' 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', isLoading: false });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Atualize suas informações pessoais e foto de perfil.
        </p>
      </div>
      
      {/* Avatar Section */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <label htmlFor="avatar-upload" className="cursor-pointer group">
            <Avatar className="w-20 h-20 transition-all duration-200 group-hover:scale-105">
              <AvatarImage src={avatarPreview || state.avatar} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                <User className="w-8 h-8" />
              </AvatarFallback>
            </Avatar>
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <div className="text-white text-center">
                <Upload className="w-5 h-5 mx-auto mb-1" />
                <span className="text-xs font-medium">Alterar</span>
              </div>
            </div>
            
            {/* Loading Overlay */}
            {uploadingAvatar && (
              <div className="absolute inset-0 bg-black/70 rounded-full flex items-center justify-center">
                <LoadingSpinner className="w-6 h-6 text-white" />
              </div>
            )}
          </label>
        </div>
        
        <div className="space-y-1">
          <h3 className="text-sm font-medium">Foto do Perfil</h3>
          <p className="text-xs text-muted-foreground">
            Clique na imagem para alterar. JPG, PNG até 5MB.
          </p>
          {uploadingAvatar && (
            <p className="text-xs text-blue-600">
              Enviando nova foto...
            </p>
          )}
          {avatarPreview && !uploadingAvatar && (
            <p className="text-xs text-green-600">
              Foto atualizada com sucesso!
            </p>
          )}
        </div>
        
        <input
          id="avatar-upload"
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/jpg"
          onChange={handleAvatarChange}
          className="hidden"
          aria-label="Selecionar nova foto de perfil"
          disabled={uploadingAvatar}
        />
      </div>

      {/* Form Fields */}
      <div className="grid gap-4">
        <div className="space-y-2">
          <Label htmlFor="profile-name">Nome Completo</Label>
          <Input
            id="profile-name"
            value={state.name}
            onChange={(e) => dispatch({ 
              type: 'UPDATE_FIELD', 
              field: 'name', 
              value: e.target.value 
            })}
            placeholder="Digite seu nome completo"
            disabled={state.isLoading}
            className="border-input focus:border-accent-primary focus:ring-accent-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-email">Email</Label>
          <Input
            id="profile-email"
            type="email"
            value={state.email}
            onChange={(e) => dispatch({ 
              type: 'UPDATE_FIELD', 
              field: 'email', 
              value: e.target.value 
            })}
            placeholder="Digite seu email"
            disabled={state.isLoading}
            className="border-input focus:border-accent-primary focus:ring-accent-primary/20"
          />
        </div>
      </div>

      <Button 
        onClick={handleSaveProfile}
        disabled={state.isLoading}
        variant="primary"
        className="w-full"
      >
        {state.isLoading ? (
          <>
            <LoadingSpinner className="mr-2" />
            Salvando...
          </>
        ) : (
          'Salvar Alterações'
        )}
      </Button>
    </div>
  );
};