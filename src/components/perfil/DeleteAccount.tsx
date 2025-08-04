import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { AlertTriangle } from "lucide-react";

interface DeleteAccountProps {
  state: any;
  dispatch: (action: any) => void;
}

export const DeleteAccount: React.FC<DeleteAccountProps> = ({ state, dispatch }) => {
  const [confirmationText, setConfirmationText] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  const CONFIRMATION_TEXT = 'EXCLUIR MINHA CONTA';

  const handleDeleteRequest = () => {
    setShowConfirmation(true);
  };

  const handleDeleteAccount = async () => {
    if (confirmationText !== CONFIRMATION_TEXT) {
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'Texto de confirmação incorreto.', 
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
        message: 'Conta excluída com sucesso. Você será redirecionado...', 
        notificationType: 'success' 
      });
      
      // Aqui você redirecionaria para a página de login
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    } catch (error) {
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'Erro ao excluir conta. Tente novamente.', 
        notificationType: 'error' 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', isLoading: false });
    }
  };

  const handleCancel = () => {
    setShowConfirmation(false);
    setConfirmationText('');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-destructive">
          <AlertTriangle className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Zona de Perigo</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Esta ação é irreversível. Todos os seus dados serão permanentemente excluídos.
        </p>
      </div>
      
      <div className="space-y-4">
        {!showConfirmation ? (
          <div className="space-y-4">
            <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <h4 className="font-medium text-destructive mb-2">Excluir Conta</h4>
              <p className="text-sm text-muted-foreground">
                Ao excluir sua conta, você perderá:
              </p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>• Todos os seus dados pessoais</li>
                <li>• Histórico de simulados e desempenho</li>
                <li>• Conversas do chat IA</li>
                <li>• Acesso a todos os recursos da plataforma</li>
              </ul>
            </div>
            
            <Button 
              variant="destructive" 
              onClick={handleDeleteRequest}
              className="w-full"
            >
              Quero Excluir Minha Conta
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <h4 className="font-medium text-destructive mb-2">Confirmação Final</h4>
              <p className="text-sm text-muted-foreground">
                Para confirmar a exclusão da sua conta, digite exatamente:
              </p>
              <p className="text-sm font-mono bg-background p-2 rounded border mt-2">
                {CONFIRMATION_TEXT}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmation-text">Texto de Confirmação</Label>
              <Input
                id="confirmation-text"
                value={confirmationText}
                onChange={(e) => setConfirmationText(e.target.value)}
                placeholder={CONFIRMATION_TEXT}
                disabled={state.isLoading}
                className="font-mono border-input focus:border-accent-primary focus:ring-accent-primary/20"
              />
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={handleCancel}
                disabled={state.isLoading}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button 
                variant="destructive" 
                onClick={handleDeleteAccount}
                disabled={state.isLoading || confirmationText !== CONFIRMATION_TEXT}
                className="flex-1"
              >
                {state.isLoading ? (
                  <>
                    <LoadingSpinner className="mr-2" />
                    Excluindo...
                  </>
                ) : (
                  'Excluir Definitivamente'
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};