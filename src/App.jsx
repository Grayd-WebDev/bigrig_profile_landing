import { useState } from 'react';
import Loader from './components/Loader';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import WhyUs from './components/WhyUs';
import Footer from './components/Footer';
import Header from './components/Header';
import UnifiedDispatcher from './components/UnifiedDispatcher';
import SocialsConnect from './components/SocialsConnect';
// import Cases from './components/Cases';
// import Portfolio from './components/Portfolio';

export default function App() {
  const [images, setImages] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const handlePreloadComplete = (preloadedImages) => {
    setImages(preloadedImages);
    setIsLoaded(true);
  };

  return (
    <>
      {/* 1. Preloader Screen */}
      {!isLoaded && <Loader onComplete={handlePreloadComplete} />}

      {/* 2. Main Page Layout (Only rendered or made visible after preload) */}
      <div style={{ display: isLoaded ? 'block' : 'none' }}>
        {/* Glassmorphic Liquid Header */}
        <Header />

        {/* Cinematic Hero */}
        <Hero preloadedImages={images} />

        {/* Asymmetrical Split "What We Do" */}
        <WhatWeDo />

        {/* Marketing Cases Block (Commented out temporarily) */}
        {/* <Cases /> */}

        {/* Portfolio Block (Commented out temporarily) */}
        {/* <Portfolio /> */}

        {/* Editorial Pillars "Why Us" */}
        <WhyUs />

        {/* Unified Ad Dispatcher Block */}
        <UnifiedDispatcher />

        {/* Socials & Connect Block */}
        <SocialsConnect />

        {/* Stark Minimal Footer */}
        <Footer />
      </div>
    </>
  );
}
