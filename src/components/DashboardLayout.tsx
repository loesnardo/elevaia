import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen w-full">
      {/* Sidebar */}
      <Sidebar 
        isOpen={isMobileMenuOpen} 
        onClose={closeMobileMenu}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative lg:ml-0">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-background border-b border-border flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMobileMenu}
            className="text-foreground"
          >
            <Menu className="w-6 h-6" />
          </Button>
          
          <div className="flex items-center gap-2">
            <img 
              src="https://i.imgur.com/bN0YB48.png" 
              alt="Eleva.ai Logo"
              className="object-contain"
              style={{ width: '28px', height: '28px' }}
            />
            <span className="font-semibold text-foreground">Eleva.ai</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto h-full">
          {children}
        </main>
      </div>
    </div>
  );
};