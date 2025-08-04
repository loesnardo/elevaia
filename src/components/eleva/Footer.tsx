import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Produto',
      links: [
        { name: 'Funcionalidades', href: '#funcionalidades' },
        { name: 'Preços', href: '#precos' },
        { name: 'Integrações', href: '#integracoes' },
        { name: 'API', href: '#api' }
      ]
    },
    {
      title: 'Empresa',
      links: [
        { name: 'Sobre nós', href: '#sobre' },
        { name: 'Blog', href: '#blog' },
        { name: 'Carreiras', href: '#carreiras' },
        { name: 'Imprensa', href: '#imprensa' }
      ]
    },
    {
      title: 'Suporte',
      links: [
        { name: 'Central de Ajuda', href: '#ajuda' },
        { name: 'Contato', href: '#contato' },
        { name: 'Status', href: '#status' },
        { name: 'Comunidade', href: '#comunidade' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacidade', href: '#privacidade' },
        { name: 'Termos', href: '#termos' },
        { name: 'Cookies', href: '#cookies' },
        { name: 'Licenças', href: '#licencas' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' }
  ];

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-[3.6rem]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <img 
                  src="https://i.imgur.com/bN0YB48.png" 
                  alt="Eleva.ai Logo" 
                  className="object-contain"
                  style={{ width: '40px', height: '40px' }}
                />
                <span className="font-poppins font-bold text-2xl text-text-primary">Eleva.ai</span>
              </div>
              
              <p className="font-inter text-text-secondary leading-relaxed max-w-sm">
                Plataforma de estudos com IA que personaliza seu aprendizado para acelerar 
                sua aprovação em concursos e vestibulares.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-text-secondary">
                  <Mail className="w-4 h-4" />
                  <span className="font-inter text-sm">contato@eleva.ai</span>
                </div>
                <div className="flex items-center gap-3 text-text-secondary">
                  <Phone className="w-4 h-4" />
                  <span className="font-inter text-sm">(11) 9999-9999</span>
                </div>
                <div className="flex items-center gap-3 text-text-secondary">
                  <MapPin className="w-4 h-4" />
                  <span className="font-inter text-sm">São Paulo, SP</span>
                </div>
              </div>
            </div>
            
            {/* Links Sections */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {footerSections.map((section, index) => (
                  <div key={index} className="space-y-4">
                    <h3 className="font-poppins font-semibold text-text-primary">
                      {section.title}
                    </h3>
                    <ul className="space-y-3">
                      {section.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <a 
                            href={link.href}
                            className="font-inter text-text-secondary hover:text-accent-primary transition-colors duration-300"
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="py-8 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="font-inter text-text-secondary text-sm">
              © {currentYear} Eleva.ai. Todos os direitos reservados.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-text-secondary/10 rounded-lg flex items-center justify-center text-text-secondary hover:bg-accent-primary hover:text-white transition-all duration-300"
                    aria-label={social.name}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;