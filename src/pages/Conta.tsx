import { useReducer, useState, useEffect } from 'react';
import { DashboardLayout } from "@/components/DashboardLayout";
import { AccountDetails } from "@/components/perfil/AccountDetails";
import { SecuritySettings } from "@/components/perfil/SecuritySettings";
import { DeleteAccount } from "@/components/perfil/DeleteAccount";
import { NotificationSettings } from "@/components/perfil/NotificationSettings";
import { Notification } from "@/components/perfil/Notification";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { User, Shield, Bell } from "lucide-react";

interface ProfileState {
  name: string;
  email: string;
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
  isLoading: boolean;
  notification: {
    show: boolean;
    message: string;
    type: 'success' | 'error';
  };
  avatar: string;
}

type ProfileAction =
  | { type: 'UPDATE_FIELD'; field: keyof ProfileState; value: any }
  | { type: 'SET_LOADING'; isLoading: boolean }
  | { type: 'SHOW_NOTIFICATION'; message: string; notificationType: 'success' | 'error' }
  | { type: 'HIDE_NOTIFICATION' }
  | { type: 'RESET_PASSWORD_FIELDS' };


const profileReducer = (state: ProfileState, action: ProfileAction): ProfileState => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        [action.field]: action.value
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.isLoading
      };
    case 'SHOW_NOTIFICATION':
      return {
        ...state,
        notification: {
          show: true,
          message: action.message,
          type: action.notificationType
        }
      };
    case 'HIDE_NOTIFICATION':
      return {
        ...state,
        notification: {
          ...state.notification,
          show: false
        }
      };
    case 'RESET_PASSWORD_FIELDS':
      return {
        ...state,
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
      };
    default:
      return state;
  }
};

const Conta = () => {
  const { user, profile } = useAuth();
  
  // Create initial state with real user data
  const getUserInitialState = (): ProfileState => ({
    name: profile?.name || user?.email?.split('@')[0] || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
    isLoading: false,
    notification: { show: false, message: '', type: 'success' },
    avatar: profile?.avatar_url || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop&crop=face'
  });

  const [state, dispatch] = useReducer(profileReducer, getUserInitialState());
  const [activeTab, setActiveTab] = useState('dados');

  // Update state when profile changes
  useEffect(() => {
    if (profile || user) {
      dispatch({ 
        type: 'UPDATE_FIELD', 
        field: 'name', 
        value: profile?.name || user?.email?.split('@')[0] || '' 
      });
      dispatch({ 
        type: 'UPDATE_FIELD', 
        field: 'email', 
        value: user?.email || '' 
      });
      dispatch({ 
        type: 'UPDATE_FIELD', 
        field: 'avatar', 
        value: profile?.avatar_url || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop&crop=face'
      });
    }
  }, [profile, user]);

  const menuItems = [
    { id: 'dados', label: 'Meus Dados', icon: User },
    { id: 'seguranca', label: 'Segurança', icon: Shield },
    { id: 'notificacoes', label: 'Notificações', icon: Bell },
  ];

  const renderSectionCard = (sectionId: string) => {
    const section = menuItems.find(item => item.id === sectionId);
    if (!section) return null;

    const Icon = section.icon;
    let content;

    switch (sectionId) {
      case 'dados':
        content = <AccountDetails state={state} dispatch={dispatch} />;
        break;
      case 'seguranca':
        content = (
          <div className="space-y-8">
            <SecuritySettings state={state} dispatch={dispatch} />
            <DeleteAccount state={state} dispatch={dispatch} />
          </div>
        );
        break;
      case 'notificacoes':
        content = <NotificationSettings state={state} dispatch={dispatch} />;
        break;
      default:
        content = <AccountDetails state={state} dispatch={dispatch} />;
    }

    return (
      <Card key={sectionId} className="bg-card border-0 shadow-educational rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-accent-primary" />
          </div>
          <h2 className="text-xl font-semibold text-card-foreground">{section.label}</h2>
        </div>
        {content}
      </Card>
    );
  };

  return (
    <DashboardLayout>
      {/* Page background */}
      <div className="min-h-screen bg-muted/30">
        <div className="max-w-4xl mx-auto p-6 space-y-8">
          {/* Page Header */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              Central da Conta
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Gerencie suas informações pessoais, segurança, notificações e configurações da conta.
            </p>
          </div>

          {/* Single Column Layout - All Cards */}
          <div className="space-y-8">
            {activeTab === 'dados' && renderSectionCard('dados')}
            {activeTab === 'seguranca' && renderSectionCard('seguranca')}
            {activeTab === 'notificacoes' && renderSectionCard('notificacoes')}
          </div>

          {/* Navigation Tabs */}
          <div className="flex justify-center">
            <div className="bg-card border-0 shadow-educational rounded-2xl p-2 flex gap-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                      activeTab === item.id
                        ? 'bg-accent-primary text-white shadow-md'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <Notification
          message={state.notification.message}
          type={state.notification.type}
          show={state.notification.show}
          onHide={() => dispatch({ type: 'HIDE_NOTIFICATION' })}
        />
      </div>
    </DashboardLayout>
  );
};

export default Conta;