import { useState } from 'react';
import { SplashScreen } from '@/components/SplashScreen';
import { Navigation } from '@/components/Navigation';
import { Opening } from '@/components/sections/Opening';
import { Work } from '@/components/sections/Work';
import { Skills } from '@/components/sections/Skills';
import { TechStack } from '@/components/sections/TechStack';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import WaterCursor from '@/components/WaterCursor';

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setTimeout(() => setContentVisible(true), 100);
  };

  return (
    <>
      <WaterCursor />

      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      <Navigation />

      <div
        className={`min-h-screen bg-background text-foreground transition-opacity duration-700 ${
          contentVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <main>
          <Opening />
          <Skills />
          <Work />
          <TechStack />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
