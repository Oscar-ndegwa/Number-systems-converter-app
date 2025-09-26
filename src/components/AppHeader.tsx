import React from 'react';
import { Calculator, Github, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

const AppHeader = () => {
  const handleInstallApp = () => {
    // Check if the app can be installed
    if ('serviceWorker' in navigator) {
      toast({
        title: 'Install App',
        description: 'Use your browser menu to install this app on your device!',
      });
    }
  };

  return (
    <header className="w-full border-b border-border bg-card/50 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Calculator className="h-8 w-8 text-primary" />
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-30 animate-glow"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Number Converter
              </h1>
              <p className="text-sm text-muted-foreground">
                Convert between number systems instantly
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleInstallApp}
              className="hidden sm:inline-flex"
            >
              <Download className="h-4 w-4 mr-2" />
              Install App
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open('https://github.com', '_blank')}
            >
              <Github className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;