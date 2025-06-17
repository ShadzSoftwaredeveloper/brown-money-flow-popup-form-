
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import LandingHeader from '@/components/LandingHeader';
import AuthModal from '@/components/AuthModal';

const Landing: React.FC = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  const handleLoginClick = () => {
    setAuthMode('login');
    setAuthModalOpen(true);
  };

  const handleSignupClick = () => {
    setAuthMode('signup');
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <LandingHeader onLoginClick={handleLoginClick} onSignupClick={handleSignupClick} />
      
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-amber dark:bg-gradient-amber-dark">
        {/* Background Image - Only for Hero Section */}
        <div className="absolute inset-0 hero-bg" />
        
        {/* Content overlay */}
        <div className="relative z-10 container mx-auto px-4 py-24 lg:py-32">
          <div className="text-center max-w-5xl mx-auto animate-fade-in">
            <div className="mb-8">
              <span className="trust-badge">
                Trusted by 10,000+ users worldwide
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 bg-gradient-text leading-tight">
              Currency Exchange
              <span className="block text-4xl md:text-5xl lg:text-6xl mt-2">Made Simple</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Get real-time exchange rates, convert currencies instantly, and track market trends with our comprehensive currency conversion platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button onClick={handleSignupClick} className="btn btn-lg btn-primary">
                Get Started Free
              </button>
              <button onClick={handleLoginClick} className="btn btn-lg btn-outline">
                Sign In
              </button>
            </div>
            <div className="mt-12 flex justify-center items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <span className="status-indicator status-green"></span>
                <span>Real-time data</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="status-indicator status-blue"></span>
                <span>100+ currencies</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="status-indicator status-purple"></span>
                <span>24/7 support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-amber-900 dark:text-amber-100">Powerful Features</h2>
          <p className="text-xl text-muted-foreground">Everything you need for currency conversion and tracking</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="card">
            <div className="card-header">
              <div className="feature-icon">
                <span>💱</span>
              </div>
              <h3 className="card-title">Currency Converter</h3>
              <p className="card-description">
                Convert between 100+ currencies with real-time exchange rates
              </p>
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <div className="feature-icon">
                <span>📊</span>
              </div>
              <h3 className="card-title">Live Charts</h3>
              <p className="card-description">
                Track currency trends with interactive charts and historical data
              </p>
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <div className="feature-icon">
                <span>⚡</span>
              </div>
              <h3 className="card-title">Real-time Rates</h3>
              <p className="card-description">
                Get up-to-the-minute exchange rates from multiple data sources
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-about">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-amber-900 dark:text-amber-100">About CurrencyExchange</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We provide reliable, fast, and accurate currency conversion services for individuals and businesses worldwide. 
              Our platform combines real-time data with user-friendly design to make currency exchange accessible to everyone.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="stats-number">100+</div>
                <div className="text-muted-foreground">Currencies Supported</div>
              </div>
              <div className="text-center">
                <div className="stats-number">24/7</div>
                <div className="text-muted-foreground">Real-time Updates</div>
              </div>
              <div className="text-center">
                <div className="stats-number">99.9%</div>
                <div className="text-muted-foreground">Uptime Guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="footer-logo">
              <span>$</span>
            </div>
            <span className="footer-brand">CurrencyExchange</span>
          </div>
          <p className="text-muted-foreground">
            © 2024 CurrencyExchange. All rights reserved.
          </p>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </div>
  );
};

export default Landing;
