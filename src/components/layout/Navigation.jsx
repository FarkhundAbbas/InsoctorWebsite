import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollEngine } from '../../hooks/useScrollEngine';

import { brandAssets } from '../../registries/asset-registry/brandAssets';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScrollEngine();
  
  const isScrolled = scrollY > 20;

  const navLinks = [
    { name: 'Platform', href: '#platform' },
    { name: 'AI', href: '#ai' },
    { name: 'Industries', href: '#industry-selection' },
    { name: 'Technology', href: '#technology' },
    { name: 'Resources', href: '#resources' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-[80px] transition-all duration-300 ${
      isScrolled ? 'bg-background-primary/80 backdrop-blur-md border-b border-border' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center w-[260px]">
            <img 
              src={brandAssets.wordmark} 
              alt="INSOCTOR" 
              className="h-[44px] md:h-[64px] w-auto max-w-full object-contain" 
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-text-secondary hover:text-accent-primary transition-colors text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-text-secondary hover:text-accent-primary text-sm font-medium mr-4">Contact</a>
            <button className="bg-panel border border-border text-text-primary px-6 py-2 rounded-full hover:bg-accent-primary hover:text-background-primary hover:border-transparent transition-all duration-300 text-sm font-semibold">
              Request Demo
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-secondary hover:text-text-primary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background-primary border-b border-border absolute w-full left-0 top-[80px]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-base font-medium text-text-secondary hover:text-accent-primary"
              >
                {link.name}
              </a>
            ))}
            <a href="#" className="block px-3 py-2 text-base font-medium text-text-secondary hover:text-accent-primary">Contact</a>
            <div className="px-3 py-4">
              <button className="w-full bg-panel border border-border text-text-primary px-6 py-2 rounded-full hover:bg-accent-primary hover:text-background-primary transition-all duration-300">
                Request Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
