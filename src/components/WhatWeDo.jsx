import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 1. Service 01 Graphic: Animated Driver Acquisition Funnel
function RecruitmentFunnelSVG({ graphicRef }) {
  return (
    <svg className="module-svg" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="funnelGlow" x1="100" y1="20" x2="100" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      
      {/* Scroll-Linked Animating Group */}
      <g ref={graphicRef} style={{ transformOrigin: '100px 80px', willChange: 'transform' }}>
        {/* Funnel Outline */}
        <path
          d="M20 20 L180 20 L120 100 L120 140 L80 140 L80 100 Z"
          stroke="var(--color-border)"
          strokeWidth="1.5"
          fill="rgba(244, 247, 253, 0.5)"
        />
        <path
          d="M35 30 L165 30 L110 95 L110 135 L90 135 L90 95 Z"
          fill="url(#funnelGlow)"
          opacity="0.15"
        />
        
        {/* Flowing dashed paths */}
        <path
          d="M60 20 Q100 80 100 140"
          stroke="var(--color-secondary)"
          strokeWidth="2"
          strokeDasharray="6 4"
          style={{ animation: 'dash 1.5s linear infinite' }}
        />
        <path
          d="M140 20 Q100 80 100 140"
          stroke="var(--color-secondary)"
          strokeWidth="2"
          strokeDasharray="6 4"
          style={{ animation: 'dash 1.5s linear infinite', animationDelay: '0.5s' }}
        />

        {/* Moving Lead Particles */}
        <circle r="4" fill="var(--color-secondary)">
          <animateMotion
            path="M60 20 Q100 80 100 140"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="4" fill="var(--color-primary)">
          <animateMotion
            path="M140 20 Q100 80 100 140"
            dur="2.5s"
            repeatCount="indefinite"
            begin="0.8s"
          />
        </circle>

        {/* Pulse nodes at conversion point */}
        <circle cx="100" cy="140" r="5" fill="var(--color-secondary)" style={{ animation: 'pulseDot 2s infinite ease-in-out' }} />
        <circle cx="100" cy="140" r="9" stroke="var(--color-secondary)" strokeWidth="1" opacity="0.5" style={{ animation: 'pulseDot 2s infinite ease-in-out', animationDelay: '0.3s' }} />
      </g>
    </svg>
  );
}

// 2. Service 02 Graphic: Pulsating Logistics Route Grid
function LogisticsNetworkSVG({ graphicRef }) {
  return (
    <svg className="module-svg" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Scroll-Linked Animating Group */}
      <g ref={graphicRef} style={{ transformOrigin: '100px 80px', willChange: 'transform' }}>
        {/* Network Lines */}
        <line x1="30" y1="40" x2="100" y2="30" stroke="var(--color-border)" strokeWidth="1.5" />
        <line x1="100" y1="30" x2="170" y2="50" stroke="var(--color-border)" strokeWidth="1.5" />
        <line x1="30" y1="40" x2="60" y2="110" stroke="var(--color-border)" strokeWidth="1.5" />
        <line x1="60" y1="110" x2="140" y2="120" stroke="var(--color-border)" strokeWidth="1.5" />
        <line x1="140" y1="120" x2="170" y2="50" stroke="var(--color-border)" strokeWidth="1.5" />
        <line x1="100" y1="30" x2="100" y2="80" stroke="var(--color-border)" strokeWidth="1.5" />
        <line x1="100" y1="80" x2="60" y2="110" stroke="var(--color-border)" strokeWidth="1.5" />
        <line x1="100" y1="80" x2="140" y2="120" stroke="var(--color-border)" strokeWidth="1.5" />

        {/* Animated Cargo Flow lines */}
        <path
          d="M30 40 L100 30 L170 50 L140 120 L60 110 Z"
          stroke="var(--color-secondary)"
          strokeWidth="2"
          strokeDasharray="8 6"
          style={{ animation: 'dashLine 2s linear infinite' }}
        />
        
        {/* Network Nodes */}
        <circle cx="30" cy="40" r="4" fill="var(--color-primary)" style={{ animation: 'signalGlow 2.5s infinite ease-in-out' }} />
        <circle cx="100" cy="30" r="4" fill="var(--color-primary)" style={{ animation: 'signalGlow 3s infinite ease-in-out', animationDelay: '0.4s' }} />
        <circle cx="170" cy="50" r="4" fill="var(--color-primary)" style={{ animation: 'signalGlow 2s infinite ease-in-out', animationDelay: '0.8s' }} />
        <circle cx="60" cy="110" r="4" fill="var(--color-primary)" style={{ animation: 'signalGlow 3.5s infinite ease-in-out', animationDelay: '0.2s' }} />
        <circle cx="140" cy="120" r="4" fill="var(--color-primary)" style={{ animation: 'signalGlow 2.8s infinite ease-in-out', animationDelay: '0.6s' }} />
        <circle cx="100" cy="80" r="5" fill="var(--color-secondary)" style={{ animation: 'signalGlow 1.5s infinite ease-in-out' }} />
      </g>
    </svg>
  );
}

// 3. Service 03 Graphic: Transforming Premium Isometric Cube
function BrandingAuthoritySVG({ graphicRef }) {
  return (
    <svg className="module-svg" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Scroll-Linked Animating Group */}
      <g ref={graphicRef} style={{ transformOrigin: '100px 80px', willChange: 'transform' }}>
        {/* Nested Auto-rotating Group */}
        <g style={{ transformOrigin: '100px 80px', animation: 'spinSlow 20s linear infinite' }}>
          {/* Outer Isometric Mesh */}
          <polygon
            points="100,30 145,55 145,105 100,130 55,105 55,55"
            stroke="var(--color-border)"
            strokeWidth="1"
            style={{ animation: 'meshPulse 4s infinite ease-in-out' }}
          />
          
          {/* Inner Isometric Hexagon */}
          <polygon
            points="100,45 130,62 130,97 100,115 70,97 70,62"
            stroke="var(--color-secondary)"
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Central Core Structure */}
          <polygon points="100,80 130,62 130,97 100,115" fill="rgba(0, 168, 255, 0.08)" />
          <polygon points="100,80 70,62 70,97 100,115" fill="rgba(14, 30, 56, 0.05)" />
          <polygon points="100,45 130,62 100,80 70,62" fill="rgba(0, 168, 255, 0.04)" />

          {/* Connecting Lines */}
          <line x1="100" y1="80" x2="100" y2="30" stroke="var(--color-border)" strokeWidth="1" />
          <line x1="100" y1="80" x2="145" y2="105" stroke="var(--color-border)" strokeWidth="1" />
          <line x1="100" y1="80" x2="55" y2="105" stroke="var(--color-border)" strokeWidth="1" />

          {/* Outer Nodes */}
          <circle cx="100" cy="30" r="3.5" fill="var(--color-primary)" />
          <circle cx="145" cy="55" r="3.5" fill="var(--color-primary)" />
          <circle cx="145" cy="105" r="3.5" fill="var(--color-primary)" />
          <circle cx="100" cy="130" r="3.5" fill="var(--color-primary)" />
          <circle cx="55" cy="105" r="3.5" fill="var(--color-primary)" />
          <circle cx="55" cy="55" r="3.5" fill="var(--color-primary)" />
        </g>
        
        {/* Static Core Accent (Anchor Point) */}
        <circle cx="100" cy="80" r="5" fill="var(--color-secondary)" />
        <circle cx="100" cy="80" r="9" stroke="var(--color-secondary)" strokeWidth="1" opacity="0.4" />
      </g>
    </svg>
  );
}

export default function WhatWeDo() {
  const sectionRef = useRef(null);
  const titleGroupRef = useRef(null);
  const modulesRef = useRef([]);

  // Individual refs for scroll-linked graphics
  const funnelGraphicRef = useRef(null);
  const networkGraphicRef = useRef(null);
  const brandingGraphicRef = useRef(null);

  modulesRef.current = [];

  const addToRefs = (el) => {
    if (el && !modulesRef.current.includes(el)) {
      modulesRef.current.push(el);
    }
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Scroll-linked animations for desktop
    mm.add('(min-width: 769px)', () => {
      // 1. Animate the title group to glide down together
      gsap.fromTo(
        titleGroupRef.current,
        { y: 0 },
        {
          y: 160,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
          },
        }
      );

      // 2. Graphic 1 (Funnel): Parallax scale and vertical translation on scroll
      gsap.fromTo(
        funnelGraphicRef.current,
        { scale: 0.85, y: -20 },
        {
          scale: 1.05,
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: funnelGraphicRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // 3. Graphic 2 (Network): Parallax rotation and subtle scale on scroll
      gsap.fromTo(
        networkGraphicRef.current,
        { rotation: -20, scale: 0.85 },
        {
          rotation: 20,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: networkGraphicRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // 4. Graphic 3 (Branding Cube): Parallax secondary rotation on scroll
      gsap.fromTo(
        brandingGraphicRef.current,
        { rotation: 0, scale: 0.85 },
        {
          rotation: 120, // Coordinated slow rotate as viewport crosses it
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: brandingGraphicRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // Staggered entry animation for service modules (all viewports)
    modulesRef.current.forEach((module) => {
      gsap.fromTo(
        module,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: module,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger && t.vars.trigger.className && t.vars.trigger.className.includes('whatwedo-module')) {
          t.kill();
        }
      });
    };
  }, []);

  return (
    <section ref={sectionRef} id="services" className="whatwedo-section section">
      <div className="container">
        <div className="whatwedo-grid">
          {/* Left Column: Pinned Title Group (Animates together on scroll) */}
          <div className="whatwedo-left">
            <div ref={titleGroupRef} className="whatwedo-title-group" style={{ willChange: 'transform' }}>
              <div className="whatwedo-title-eyebrow">
                Services
              </div>
              <h2 className="whatwedo-title">
                What We Do
              </h2>
            </div>
          </div>

          {/* Right Column: Scrollable Modules with custom SVGs */}
          <div className="whatwedo-right">
            {/* Service 01 */}
            <div ref={addToRefs} className="whatwedo-module">
              <div className="module-info">
                <div className="module-number">01 // LEAD ACQUISITION SYSTEMS</div>
                <h3 className="module-title">Lead Acquisition Systems</h3>
                <p className="module-text">
                  Architecting end-to-end digital acquisition funnels that find,
                  pre-qualify, and deliver qualified prospects directly to your sales desk.
                  We eliminate friction to fill your pipeline with high-value leads.
                </p>
              </div>
              <div className="module-graphic-wrapper">
                <RecruitmentFunnelSVG graphicRef={funnelGraphicRef} />
              </div>
            </div>

            {/* Service 02 */}
            <div ref={addToRefs} className="whatwedo-module">
              <div className="module-info">
                <div className="module-number">02 // B2B LEAD GENERATION</div>
                <h3 className="module-title">B2B Lead Gen & Commercial Growth</h3>
                <p className="module-text">
                  Connecting enterprise partners, advanced software platforms, and transaction
                  portals with service providers and marketing operations.
                </p>
              </div>
              <div className="module-graphic-wrapper">
                <LogisticsNetworkSVG graphicRef={networkGraphicRef} />
              </div>
            </div>

            {/* Service 03 */}
            <div ref={addToRefs} className="whatwedo-module">
              <div className="module-info">
                <div className="module-number">03 // ENTERPRISE BRANDING</div>
                <h3 className="module-title">Specialized Enterprise Branding</h3>
                <p className="module-text">
                  Transforming emerging service platforms and digital assets
                  (like Kavkaz Hub and Mobile Terminals) into market-dominant, high-authority brands.
                </p>
              </div>
              <div className="module-graphic-wrapper">
                <BrandingAuthoritySVG graphicRef={brandingGraphicRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
