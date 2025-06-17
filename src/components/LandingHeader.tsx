
import React from 'react';
import { Button } from '@/components/ui/button';

interface LandingHeaderProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}

const LandingHeader: React.FC<LandingHeaderProps> = ({ onLoginClick, onSignupClick }) => {
  return (
    <header className="bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">$</span>
          </div>
          <span className="text-xl font-bold text-foreground">CurrencyExchange</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
        </nav>
        
        <div className="flex items-center space-x-3">
          <Button variant="ghost" onClick={onLoginClick}>
            Login
          </Button>
          <Button onClick={onSignupClick}>
            Sign Up
          </Button>
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;
