import { useEffect, useState, useRef } from 'react';

export default function Loader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const totalFrames = 300;
  const loadedCount = useRef(0);

  useEffect(() => {
    const imagesArray = [];
    let isMounted = true;

    // Fast-path for no frames or environment check
    if (totalFrames === 0) {
      onComplete([]);
      return;
    }

    const checkLoadComplete = () => {
      loadedCount.current += 1;
      const progress = Math.min(
        100,
        Math.round((loadedCount.current / totalFrames) * 100)
      );

      if (isMounted) {
        setPercent(progress);
      }

      if (loadedCount.current === totalFrames) {
        // Short timeout to let the user see 100% loaded
        setTimeout(() => {
          if (isMounted) {
            onComplete(imagesArray);
          }
        }, 300);
      }
    };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const indexStr = String(i + 1).padStart(3, '0');
      img.src = `/assets/hero-frames-truck/ezgif-frame-${indexStr}.jpg`;

      img.onload = checkLoadComplete;
      img.onerror = () => {
        // Fallback for errors to prevent blocking the website load
        console.warn(`Failed to load frame ${indexStr}`);
        checkLoadComplete();
      };

      imagesArray.push(img);
    }

    return () => {
      isMounted = false;
    };
  }, [onComplete]);

  return (
    <div className="preloader-screen">
      <img
        src="/assets/logo.png"
        alt="Big Rig Marketing Logo"
        className="preloader-logo"
      />
      <div className="preloader-percentage">
        {percent}%
      </div>
    </div>
  );
}
