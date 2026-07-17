import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function UnifiedDispatcher() {
  const sectionRef = useRef(null);
  const coreNodeRef = useRef(null);
  const googleCardRef = useRef(null);
  const fbCardRef = useRef(null);
  const ytCardRef = useRef(null);
  const tgCardRef = useRef(null);

  const path1Ref = useRef(null);
  const path2Ref = useRef(null);
  const path3Ref = useRef(null);
  const path4Ref = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop timeline: interactive drawing on scroll
    mm.add('(min-width: 769px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 75%',
          scrub: 1.5,
        },
      });

      // 1. Reveal central dispatcher node
      tl.fromTo(
        coreNodeRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' }
      );

      // 2. Draw pipeline paths outwards from center
      tl.fromTo(
        [path1Ref.current, path2Ref.current, path3Ref.current, path4Ref.current],
        { strokeDashoffset: 350 },
        { strokeDashoffset: 0, duration: 0.8, ease: 'power1.inOut' },
        '-=0.2'
      );

      // 3. Reveal and pop the 4 social cards
      tl.fromTo(
        [googleCardRef.current, fbCardRef.current, ytCardRef.current, tgCardRef.current],
        { scale: 0.8, opacity: 0, y: 15 },
        { scale: 1, opacity: 1, y: 0, stagger: 0.15, duration: 0.6, ease: 'power2.out' },
        '-=0.6'
      );
    });

    // Mobile/Tablet timeline: simple sequential stagger fade-in
    mm.add('(max-width: 768px)', () => {
      const tlMobile = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      tlMobile.fromTo(
        coreNodeRef.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }
      ).fromTo(
        [googleCardRef.current, fbCardRef.current, ytCardRef.current, tgCardRef.current],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      );
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => {
        if (
          t.vars.trigger &&
          typeof t.vars.trigger.className === 'string' &&
          t.vars.trigger.className.includes('dispatcher-')
        ) {
          t.kill();
        }
      });
    };
  }, []);

  return (
    <section ref={sectionRef} id="dispatcher" className="dispatcher-section section">
      <div className="container">
        <div className="dispatcher-grid">
          
          {/* Left Column: Context Copy */}
          <div className="dispatcher-info">
            <span className="dispatcher-eyebrow">Multichannel Integration</span>
            <h2 className="dispatcher-title">Unified Ad Dispatcher</h2>
            <p className="dispatcher-text">
              We do not limit your campaign reach to a single network. Big Rig acts as the central engine, 
              orchestrating intent-based searches on Google, video branding on YouTube, high-conversion 
              social campaigns on Facebook & Instagram, and instant notifications on Telegram.
            </p>
            <p className="dispatcher-text">
              Our synchronized pipeline redirects traffic, coordinates channels, and deploys automatic qualification 
              mechanisms so you only receive vetted, business-ready prospects.
            </p>
          </div>

          {/* Right Column: Interactive Dispatcher Visualizer Board */}
          <div className="dispatcher-board">
            {/* Dark grid background overlay */}
            <div className="dispatcher-grid-overlay" />

            {/* Desktop SVG pipelines canvas */}
            <svg className="dispatcher-svg" width="100%" height="100%" viewBox="0 0 600 500" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pipelineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--color-primary)" />
                  <stop offset="100%" stopColor="var(--color-secondary)" />
                </linearGradient>
              </defs>

              {/* Background static dashed curves */}
              <path d="M 300 250 Q 200 250 110 100" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.5" fill="none" />
              <path d="M 300 250 Q 400 250 490 100" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.5" fill="none" />
              <path d="M 300 250 Q 200 250 110 400" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.5" fill="none" />
              <path d="M 300 250 Q 400 250 490 400" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.5" fill="none" />

              {/* Animated active paths */}
              <path
                ref={path1Ref}
                d="M 300 250 Q 200 250 110 100"
                stroke="url(#pipelineGrad)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="350"
                strokeDashoffset="350"
                className="dispatcher-pipeline"
              />
              <path
                ref={path2Ref}
                d="M 300 250 Q 400 250 490 100"
                stroke="url(#pipelineGrad)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="350"
                strokeDashoffset="350"
                className="dispatcher-pipeline"
              />
              <path
                ref={path3Ref}
                d="M 300 250 Q 200 250 110 400"
                stroke="url(#pipelineGrad)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="350"
                strokeDashoffset="350"
                className="dispatcher-pipeline"
              />
              <path
                ref={path4Ref}
                d="M 300 250 Q 400 250 490 400"
                stroke="url(#pipelineGrad)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="350"
                strokeDashoffset="350"
                className="dispatcher-pipeline"
              />
            </svg>

            {/* Central Node Card (Big Rig Logo) */}
            <div ref={coreNodeRef} className="dispatcher-card core-node">
              <div className="core-node-inner">
                <img src="/assets/logo.png" alt="Big Rig Core" className="core-node-logo" />
                <div className="core-node-text">
                  <span className="core-tag">BIG RIG CORE</span>
                  <span className="core-status">DISPATCHING</span>
                </div>
              </div>
            </div>

            {/* Social Node Card 1: Google Ads (Top-Left) */}
            <div ref={googleCardRef} className="dispatcher-card social-node google-node">
              <div className="social-card-header">
                {/* Custom Google Outlined SVG */}
                <svg className="social-svg-logo" viewBox="0 0 24 24" width="18" height="18">
                  <path
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 1.56-1.56 2.95-3.18 3.5v2.88h5.08c2.97-2.74 4.68-6.77 4.68-11.53c0-.62-.05-1.22-.15-1.58z"
                    fill="#fff"
                  />
                  <path
                    d="M12.18 21c4.05 0 7.44-1.34 9.93-3.64l-5.08-2.88c-1.41.95-3.21 1.52-4.85 1.52c-3.75 0-6.92-2.52-8.06-5.9H1v3.08C3.49 18.06 7.55 21 12.18 21z"
                    fill="rgba(255,255,255,0.7)"
                  />
                  <path
                    d="M4.12 10.1A7.63 7.63 0 0 1 4.12 14v-3.08H1V14.1c-.65-1.33-1.02-2.83-1.02-4.42c0-1.59.37-3.09 1.02-4.42v3.08h3.12z"
                    fill="rgba(255,255,255,0.5)"
                  />
                  <path
                    d="M12.18 3c2.72 0 5.16 1 7.08 2.82l5.08-5.08C20.44 1.34 17.05 0 12.18 0C7.55 0 3.49 2.94 1 7.82l3.12 3.08c1.14-3.38 4.31-5.9 8.06-5.9z"
                    fill="rgba(255,255,255,0.8)"
                  />
                </svg>
                <span className="social-card-name">Google Ads</span>
              </div>
              <div className="social-card-body">
                <span className="social-stat">Direct intent search</span>
              </div>
            </div>

            {/* Social Node Card 2: Meta (Facebook & Instagram) (Top-Right) */}
            <div ref={fbCardRef} className="dispatcher-card social-node facebook-node">
              <div className="social-card-header">
                {/* Meta Outlined SVG */}
                <svg className="social-svg-logo" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span className="social-card-name">Meta Ads</span>
              </div>
              <div className="social-card-body">
                <span className="social-stat">High-volume sales leads</span>
              </div>
            </div>

            {/* Social Node Card 3: YouTube (Bottom-Left) */}
            <div ref={ytCardRef} className="dispatcher-card social-node youtube-node">
              <div className="social-card-header">
                {/* YouTube Outlined SVG */}
                <svg className="social-svg-logo" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#fff" />
                </svg>
                <span className="social-card-name">YouTube</span>
              </div>
              <div className="social-card-body">
                <span className="social-stat">High-impact brand videos</span>
              </div>
            </div>

            {/* Social Node Card 4: Telegram (Bottom-Right) */}
            <div ref={tgCardRef} className="dispatcher-card social-node telegram-node">
              <div className="social-card-header">
                {/* Telegram Outlined SVG */}
                <svg className="social-svg-logo" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
                <span className="social-card-name">Telegram</span>
              </div>
              <div className="social-card-body">
                <span className="social-stat">Instant sales lead dispatch</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
