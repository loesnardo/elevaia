import React from 'react';
import { Link } from 'react-router-dom';

interface NavItemProps {
  href: string;
  isActive: boolean;
  children: React.ReactNode;
  icon: React.ReactNode;
  onClick?: () => void;
}

export const NavItem: React.FC<NavItemProps> = ({ 
  href, 
  isActive, 
  children, 
  icon, 
  onClick 
}) => {
  return (
    <Link 
      to={href} 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        isActive 
          ? 'bg-secondary text-white font-medium shadow-sm' 
          : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
      }`}
    >
      <div className="w-5 h-5 flex-shrink-0">
        {icon}
      </div>
      <span className="truncate">{children}</span>
    </Link>
  );
};