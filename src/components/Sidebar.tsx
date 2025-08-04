import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NavItem } from './NavItem';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Home, 
  MessageSquare, 
  User, 
  BarChart3, 
  BookOpen, 
  LogOut,
  X,
  Sun,
  Moon,
  HomeIcon,
  MessageSquareIcon,
  UserIcon,
  BarChart3Icon,
  BookOpenIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
}

const navItems = [
  { 
    href: '/dashboard', 
    label: 'Dashboard', 
    icon: <Home className="w-5 h-5" />,
    iconSolid: <HomeIcon className="w-5 h-5" />
  },
  { 
    href: '/chat', 
    label: 'Chat IA', 
    icon: <MessageSquare className="w-5 h-5" />,
    iconSolid: <MessageSquareIcon className="w-5 h-5" />
  },
  { 
    href: '/simulados', 
    label: 'Simulados', 
    icon: <BookOpen className="w-5 h-5" />,
    iconSolid: <BookOpenIcon className="w-5 h-5" />
  },
  { 
    href: '/desempenho', 
    label: 'Desempenho', 
    icon: <BarChart3 className="w-5 h-5" />,
    iconSolid: <BarChart3Icon className="w-5 h-5" />
  },
  { 
    href: '/conta', 
    label: 'Conta', 
    icon: <User className="w-5 h-5" />,
    iconSolid: <UserIcon className="w-5 h-5" />
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, className = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const { theme, toggleTheme } = useTheme();
  const { user, profile, signOut } = useAuth();

  const handleLogout = async () => {
    console.log('🚪 Iniciando logout...');
    try {
      console.log('🔐 Chamando signOut...');
      await signOut();
      console.log('✅ SignOut concluído, navegando para /');
      navigate('/');
      console.log('✅ Navegação concluída');
    } catch (error) {
      console.error('❌ Erro ao fazer logout:', error);
    }
  };

  const displayName = profile?.name || user?.email?.split('@')[0] || 'Usuário';
  const displayEmail = user?.email || 'email@exemplo.com';
  const avatarFallback = displayName.charAt(0).toUpperCase();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-80 bg-sidebar border-r border-sidebar-border flex-shrink-0
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:sticky lg:z-auto lg:h-screen
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        ${className}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.imgur.com/bN0YB48.png" 
                alt="Eleva.ai Logo" 
                className="object-contain"
                style={{ width: '34px', height: '34px' }}
              />
              <h1 className="font-bold text-lg text-sidebar-foreground">Eleva.ai</h1>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Theme Toggle Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="text-sidebar-foreground hover:bg-sidebar-accent transition-all duration-200 hover:rotate-12"
                title={theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </Button>
              
              {/* Close button for mobile */}
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="lg:hidden text-sidebar-foreground"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <div className="space-y-1">
              {navItems.map((item) => (
                <NavItem
                  key={item.href}
                  href={item.href}
                  isActive={currentPath === item.href}
                  icon={currentPath === item.href ? item.iconSolid : item.icon}
                  onClick={onClose} // Close mobile menu on navigation
                >
                  {item.label}
                </NavItem>
              ))}
            </div>
          </nav>

          {/* User Profile Section */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent/50">
              <Avatar className="w-10 h-10">
                <AvatarImage src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop&crop=face" />
                <AvatarFallback className="bg-primary text-primary-foreground">{avatarFallback}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {displayName}
                </p>
                <p className="text-xs text-sidebar-foreground/70 truncate">
                  {displayEmail}
                </p>
              </div>
              
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleLogout}
                className="text-sidebar-foreground hover:text-destructive flex-shrink-0 transition-all duration-200 hover:scale-110"
                title="Sair"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};