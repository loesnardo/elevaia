import { Button } from "@/components/ui/button";
import { User, Shield, Bell } from "lucide-react";

interface ContaMenuProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const ContaMenu: React.FC<ContaMenuProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'dados', label: 'Meus Dados', icon: User },
    { id: 'seguranca', label: 'Segurança', icon: Shield },
    { id: 'notificacoes', label: 'Notificações', icon: Bell },
  ];

  return (
    <div className="flex flex-col space-y-2 w-48">
      {menuItems.map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            variant={activeTab === item.id ? "default" : "ghost"}
            className="justify-start gap-3 w-full"
            onClick={() => onTabChange(item.id)}
          >
            <Icon className="w-4 h-4" />
            {item.label}
          </Button>
        );
      })}
    </div>
  );
};