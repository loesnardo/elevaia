import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { PasswordStrengthIndicator } from "./PasswordStrengthIndicator";

interface SecuritySettingsProps {
  state: any;
  dispatch: (action: any) => void;
}

export const SecuritySettings: React.FC<SecuritySettingsProps> = ({ state, dispatch }) => {
  const handleChangePassword = async () => {
    if (state.newPassword !== state.confirmNewPassword) {
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'As senhas não coincidem.', 
        notificationType: 'error' 
      });
      return;
    }

    if (state.newPassword.length < 8) {
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'A nova senha deve ter pelo menos 8 caracteres.', 
        notificationType: 'error' 
      });
      return;
    }

    dispatch({ type: 'SET_LOADING', isLoading: true });
    
    try {
      // Simular chamada à API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'Senha alterada com sucesso!', 
        notificationType: 'success' 
      });
      
      dispatch({ type: 'RESET_PASSWORD_FIELDS' });
    } catch (error) {
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'Erro ao alterar senha. Tente novamente.', 
        notificationType: 'error' 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', isLoading: false });
    }
  };

  const isFormValid = state.currentPassword && 
                     state.newPassword && 
                     state.confirmNewPassword &&
                     state.newPassword === state.confirmNewPassword &&
                     state.newPassword.length >= 8;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Altere sua senha para manter sua conta segura.
        </p>
      </div>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="current-password">Senha Atual</Label>
          <Input
            id="current-password"
            type="password"
            value={state.currentPassword}
            onChange={(e) => dispatch({ 
              type: 'UPDATE_FIELD', 
              field: 'currentPassword', 
              value: e.target.value 
            })}
            placeholder="Digite sua senha atual"
            disabled={state.isLoading}
            className="border-input focus:border-accent-primary focus:ring-accent-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="new-password">Nova Senha</Label>
          <Input
            id="new-password"
            type="password"
            value={state.newPassword}
            onChange={(e) => dispatch({ 
              type: 'UPDATE_FIELD', 
              field: 'newPassword', 
              value: e.target.value 
            })}
            placeholder="Digite sua nova senha"
            disabled={state.isLoading}
            className="border-input focus:border-accent-primary focus:ring-accent-primary/20"
          />
          {state.newPassword && (
            <PasswordStrengthIndicator password={state.newPassword} />
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm-password">Confirmar Nova Senha</Label>
          <Input
            id="confirm-password"
            type="password"
            value={state.confirmNewPassword}
            onChange={(e) => dispatch({ 
              type: 'UPDATE_FIELD', 
              field: 'confirmNewPassword', 
              value: e.target.value 
            })}
            placeholder="Confirme sua nova senha"
            disabled={state.isLoading}
            className="border-input focus:border-accent-primary focus:ring-accent-primary/20"
          />
          {state.confirmNewPassword && state.newPassword !== state.confirmNewPassword && (
            <p className="text-sm text-destructive">As senhas não coincidem</p>
          )}
        </div>

        <Button 
          onClick={handleChangePassword}
          disabled={state.isLoading || !isFormValid}
          variant="primary"
          className="w-full"
        >
          {state.isLoading ? (
            <>
              <LoadingSpinner className="mr-2" />
              Alterando Senha...
            </>
          ) : (
            'Alterar Senha'
          )}
        </Button>
      </div>
    </div>
  );
};