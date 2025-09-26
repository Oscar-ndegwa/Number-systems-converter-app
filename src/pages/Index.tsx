import AppHeader from '@/components/AppHeader';
import NumberConverter from '@/components/NumberConverter';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Professional Number System Converter
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Convert between binary, decimal, hexadecimal, and octal number systems with real-time results. 
            Perfect for programmers, students, and anyone working with different number bases.
          </p>
        </div>
        <NumberConverter />
      </main>
      
      <footer className="mt-16 py-8 border-t border-border bg-card/20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Built with React, TypeScript & Tailwind CSS • Install as PWA for offline use
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
