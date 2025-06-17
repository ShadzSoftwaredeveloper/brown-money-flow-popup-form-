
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
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950 dark:via-orange-950 dark:to-yellow-950 relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5 dark:opacity-10"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)',
        }}
      />
      
      {/* Content overlay */}
      <div className="relative z-10">
        <LandingHeader onLoginClick={handleLoginClick} onSignupClick={handleSignupClick} />
        
        {/* Hero Section - Enhanced Upper Section */}
        <section className="container mx-auto px-4 py-24 lg:py-32">
          <div className="text-center max-w-5xl mx-auto animate-fade-in">
            <div className="mb-8">
              <span className="inline-block px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 rounded-full text-sm font-medium mb-4">
                Trusted by 10,000+ users worldwide
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent leading-tight">
              Currency Exchange
              <span className="block text-4xl md:text-5xl lg:text-6xl mt-2">Made Simple</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Get real-time exchange rates, convert currencies instantly, and track market trends with our comprehensive currency conversion platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button size="lg" onClick={handleSignupClick} className="text-lg px-10 py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 shadow-xl transform hover:scale-105 transition-all duration-200">
                Get Started Free
              </Button>
              <Button size="lg" variant="outline" onClick={handleLoginClick} className="text-lg px-10 py-4 border-2 border-amber-300 dark:border-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 shadow-lg">
                Sign In
              </Button>
            </div>
            <div className="mt-12 flex justify-center items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Real-time data</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>100+ currencies</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>24/7 support</span>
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
            <Card className="hover:shadow-xl transition-all duration-300 backdrop-blur-sm bg-white/80 dark:bg-amber-950/80 border-amber-200 dark:border-amber-800 hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">💱</span>
                </div>
                <CardTitle className="text-amber-900 dark:text-amber-100">Currency Converter</CardTitle>
                <CardDescription>
                  Convert between 100+ currencies with real-time exchange rates
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-xl transition-all duration-300 backdrop-blur-sm bg-white/80 dark:bg-amber-950/80 border-amber-200 dark:border-amber-800 hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <CardTitle className="text-amber-900 dark:text-amber-100">Live Charts</CardTitle>
                <CardDescription>
                  Track currency trends with interactive charts and historical data
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="hover:shadow-xl transition-all duration-300 backdrop-blur-sm bg-white/80 dark:bg-amber-950/80 border-amber-200 dark:border-amber-800 hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <CardTitle className="text-amber-900 dark:text-amber-100">Real-time Rates</CardTitle>
                <CardDescription>
                  Get up-to-the-minute exchange rates from multiple data sources
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-gradient-to-r from-amber-100/50 to-orange-100/50 dark:from-amber-900/50 dark:to-orange-900/50 backdrop-blur-sm py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-amber-900 dark:text-amber-100">About CurrencyExchange</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We provide reliable, fast, and accurate currency conversion services for individuals and businesses worldwide. 
                Our platform combines real-time data with user-friendly design to make currency exchange accessible to everyone.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">100+</div>
                  <div className="text-muted-foreground">Currencies Supported</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">24/7</div>
                  <div className="text-muted-foreground">Real-time Updates</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">99.9%</div>
                  <div className="text-muted-foreground">Uptime Guarantee</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-amber-50/80 dark:bg-amber-950/80 backdrop-blur-sm border-t border-amber-200 dark:border-amber-800 py-12">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-amber-600 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">$</span>
              </div>
              <span className="text-xl font-bold text-amber-900 dark:text-amber-100">CurrencyExchange</span>
            </div>
            <p className="text-muted-foreground">
              © 2024 CurrencyExchange. All rights reserved.
            </p>
          </div>
        </footer>
      </div>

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
