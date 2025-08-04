import { useEffect } from 'react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, X } from "lucide-react";

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  show: boolean;
  onHide: () => void;
}

export const Notification: React.FC<NotificationProps> = ({ 
  message, 
  type, 
  show, 
  onHide 
}) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onHide();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [show, onHide]);

  if (!show) return null;

  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 duration-300">
      <div className={cn(
        "flex items-center gap-3 p-4 rounded-lg shadow-lg border max-w-md",
        "backdrop-blur-sm",
        type === 'success' && "bg-secondary/10 border-secondary/20 text-secondary",
        type === 'error' && "bg-destructive/10 border-destructive/20 text-destructive"
      )}>
        {type === 'success' ? (
          <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
        ) : (
          <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
        )}
        
        <p className="text-sm font-medium flex-1">
          {message}
        </p>
        
        <Button
          onClick={onHide}
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          aria-label="Fechar notificação"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};