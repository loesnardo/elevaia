import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X, Sun, Moon, ArrowUp, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { user, profile, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-surface/95 backdrop-blur-md border-b border-border shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Mobile: left aligned, Desktop: with right margin */}
          <div className="flex items-center gap-2 md:mr-8">
            <img 
              src="https://i.imgur.com/bN0YB48.png" 
              alt="Eleva.ai Logo" 
              className="object-contain"
              style={{ width: '37px', height: '37px' }}
            />
            <span className="font-poppins font-bold text-xl text-text-primary">Eleva.ai</span>
          </div>

          {/* Center Navigation Links */}
          <div className="hidden md:flex items-center flex-1 justify-center">
            <div className="flex items-center space-x-8">
              <Button 
                onClick={() => scrollToSection('funcionalidades')}
                variant="ghost"
                className="hover:bg-accent-primary hover:text-white transition-all duration-300"
              >
                Funcionalidades
              </Button>
              <Button 
                onClick={() => scrollToSection('depoimentos')}
                variant="ghost"
                className="hover:bg-accent-primary hover:text-white transition-all duration-300"
              >
                Depoimentos
              </Button>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button
              onClick={toggleTheme}
              variant="outline"
              size="icon"
              className="hover:bg-accent-primary hover:text-white transition-all duration-300"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
            
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-text-primary">
                  <User className="w-4 h-4" />
                  <span className="font-inter font-medium text-sm">
                    {profile?.name || 'Usuário'}
                  </span>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login">
                  <Button 
                    variant="outline" 
                    className="font-inter font-medium border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-white transition-all duration-300"
                  >
                    Entrar
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button 
                    variant="primary"
                    className="font-inter font-medium"
                  >
                    Cadastrar
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              onClick={toggleTheme}
              variant="outline"
              size="icon"
              className="hover:bg-accent-primary hover:text-white transition-all duration-300"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
            <Button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              variant="outline"
              size="icon"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-surface border border-border rounded-lg mt-2 p-4 shadow-lg animate-fade-in-up">
            <div className="flex flex-col space-y-4">
              <Button 
                onClick={() => scrollToSection('funcionalidades')}
                variant="ghost"
                className="justify-start hover:bg-accent-primary hover:text-white transition-all duration-300"
              >
                Funcionalidades
              </Button>
              <Button 
                onClick={() => scrollToSection('depoimentos')}
                variant="ghost"
                className="justify-start hover:bg-accent-primary hover:text-white transition-all duration-300"
              >
                Depoimentos
              </Button>
              {user ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-text-primary px-3 py-2">
                    <User className="w-4 h-4" />
                    <span className="font-inter font-medium text-sm">
                      {profile?.name || 'Usuário'}
                    </span>
                  </div>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="w-full justify-start gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair
                  </Button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="w-full">
                    <Button 
                      variant="outline" 
                      className="w-full font-inter font-medium border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-white transition-all duration-300"
                    >
                      Entrar
                    </Button>
                  </Link>
                  <Link to="/signup" className="w-full">
                    <Button 
                      variant="primary"
                      className="w-full font-inter font-medium"
                    >
                      Cadastrar
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;