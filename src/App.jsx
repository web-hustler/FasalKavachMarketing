import { useCallback, useRef, useState } from 'react';
import ScrollProgressBar from './components/marketing/ScrollProgressBar';
import SnowfallCanvas from './components/marketing/SnowfallCanvas';
import Navbar from './components/marketing/Navbar';
import HeroSection from './components/marketing/HeroSection';
import BentoFeatures from './components/marketing/BentoFeatures';
import ProductShowcase from './components/marketing/ProductShowcase';
import DailyPipeline from './components/marketing/DailyPipeline';
import AwsArchitecture from './components/marketing/AwsArchitecture';
import Footer from './components/marketing/Footer';
import { ToastProvider, useToast } from './components/ui/Toast';
import { useSpeechAdvisory } from './hooks/useSpeechAdvisory';

function MarketingPage() {
  const [activeTab, setActiveTab] = useState('farmer');
  const [flashAlert, setFlashAlert] = useState(false);
  const flashTimerRef = useRef(null);
  const { showToast } = useToast();
  const { playingId, togglePlay } = useSpeechAdvisory(showToast);

  const handleJumpToDemo = useCallback(() => {
    setActiveTab('farmer');
    const demoEl = document.getElementById('demo');
    demoEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => {
      setFlashAlert(false);
      window.requestAnimationFrame(() => setFlashAlert(true));
      window.setTimeout(() => setFlashAlert(false), 900);
    }, 450);
  }, []);

  return (
    <div className="min-h-screen bg-frostbg text-ink">
      <ScrollProgressBar />
      <SnowfallCanvas active />
      <Navbar />

      <main>
        <HeroSection
          playingId={playingId}
          onTogglePlay={togglePlay}
          onJumpToDemo={handleJumpToDemo}
        />
        <BentoFeatures />
        <ProductShowcase
          activeTab={activeTab}
          onTabChange={setActiveTab}
          playingId={playingId}
          onTogglePlay={togglePlay}
          flashAlert={flashAlert}
        />
        <DailyPipeline />
        <AwsArchitecture />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <MarketingPage />
    </ToastProvider>
  );
}
