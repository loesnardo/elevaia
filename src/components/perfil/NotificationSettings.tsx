import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Bell, Mail, MessageSquare, Calendar } from "lucide-react";

interface NotificationSettingsProps {
  state: any;
  dispatch: (action: any) => void;
}

export const NotificationSettings: React.FC<NotificationSettingsProps> = ({ state, dispatch }) => {
  const handleSaveNotifications = async () => {
    dispatch({ type: 'SET_LOADING', isLoading: true });
    
    try {
      // Simular chamada à API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'Configurações de notificação atualizadas com sucesso!', 
        notificationType: 'success' 
      });
    } catch (error) {
      dispatch({ 
        type: 'SHOW_NOTIFICATION', 
        message: 'Erro ao atualizar configurações. Tente novamente.', 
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
          Controle como e quando você recebe notificações sobre sua atividade.
        </p>
      </div>
      
      <div className="space-y-6">
        {/* Email Notifications */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Notificações por Email</h4>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="email-simulados" className="text-sm font-medium">
                    Resultados de Simulados
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Receba por email quando completar um simulado
                  </p>
                </div>
              </div>
              <Switch 
                id="email-simulados" 
                defaultChecked={true}
                disabled={state.isLoading}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="email-chat" className="text-sm font-medium">
                    Resumos do Chat IA
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Resumo semanal das suas conversas com a IA
                  </p>
                </div>
              </div>
              <Switch 
                id="email-chat" 
                defaultChecked={false}
                disabled={state.isLoading}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="email-lembretes" className="text-sm font-medium">
                    Lembretes de Estudo
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Lembretes para manter sua rotina de estudos
                  </p>
                </div>
              </div>
              <Switch 
                id="email-lembretes" 
                defaultChecked={true}
                disabled={state.isLoading}
              />
            </div>
          </div>
        </div>

        {/* Push Notifications */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Notificações Push</h4>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="push-geral" className="text-sm font-medium">
                    Notificações Gerais
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Atualizações importantes da plataforma
                  </p>
                </div>
              </div>
              <Switch 
                id="push-geral" 
                defaultChecked={true}
                disabled={state.isLoading}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="push-chat" className="text-sm font-medium">
                    Respostas do Chat IA
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Quando a IA responder suas perguntas
                  </p>
                </div>
              </div>
              <Switch 
                id="push-chat" 
                defaultChecked={false}
                disabled={state.isLoading}
              />
            </div>
          </div>
        </div>

        <Button 
          onClick={handleSaveNotifications}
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
            'Salvar Configurações'
          )}
        </Button>
      </div>
    </div>
  );
};