import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ preloadedImages }) {
  const containerRef = useRef(null);
  const pinRef = useRef(null);
  const windowRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const initialTextRef = useRef(null);
  const headlineRef = useRef(null);
  const ctaRef = useRef(null);
  const telemetryRef = useRef(null);
  const laneLineRef = useRef(null);
  const laneDotRef = useRef(null);
  const counterRef = useRef(null);
  const funnelBarRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({ name: '', contact: '', company: '', website: '' });
  const [formStatus, setFormStatus] = useState('idle'); // idle | sending | success | error

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.contact) return;

    setFormStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: 'Hero Form',
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', contact: '', company: '', website: '' });
      } else {
        setFormStatus('error');
      }
      setTimeout(() => {
        setFormStatus('idle');
      }, 4000);
    } catch (err) {
      console.error('API error:', err);
      setFormStatus('error');
      setTimeout(() => {
        setFormStatus('idle');
      }, 4000);
    }
  };

  // 1. Play cinematic frames frame-by-frame linked to scroll progress
  useEffect(() => {
    if (!preloadedImages || preloadedImages.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = (index) => {
      const img = preloadedImages[index];
      if (img && img.complete) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    };

    // Draw initial frame (frame 0)
    drawFrame(0);

    const imageSeq = { frame: 0 };
    const windowEl = windowRef.current;
    const overlayEl = overlayRef.current;
    const initialTextEl = initialTextRef.current;
    const headlineEl = headlineRef.current;
    const ctaEl = ctaRef.current;

    // GSAP ScrollTrigger timeline to bind elements to scroll progress
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        pin: pinRef.current,
        pinSpacing: false,
      },
    });

    // Animate frames from index 0 to 299 based on scroll scrub
    tl.to(
      imageSeq,
      {
        frame: preloadedImages.length - 1,
        snap: 'frame',
        ease: 'none',
        onUpdate: () => {
          drawFrame(Math.floor(imageSeq.frame));
        },
        duration: 1,
      },
      0
    );

    // Animate video window scale to 100% full bleed
    tl.to(
      windowEl,
      {
        width: '100vw',
        height: '100vh',
        borderRadius: '0px',
        duration: 0.5,
        ease: 'power2.inOut',
      },
      0
    );

    // Fade out initial typography
    tl.to(
      initialTextEl,
      {
        opacity: 0,
        y: -20,
        duration: 0.15,
        ease: 'power2.out',
      },
      0
    );

    // Fade in sheer overlay
    tl.to(
      overlayEl,
      {
        opacity: 1,
        duration: 0.35,
        ease: 'power1.inOut',
      },
      0.35
    );

    // Fade in main headline
    tl.to(
      headlineEl,
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: 'power3.out',
      },
      0.5
    );

    // Fade in CTA Form
    tl.to(
      ctaEl,
      {
        opacity: 1,
        y: 0,
        duration: 0.2,
        ease: 'power2.out',
      },
      0.75
    );

    // Fade in telemetry panel
    tl.fromTo(
      telemetryRef.current,
      { opacity: 0, x: 40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.25,
        ease: 'power2.out',
      },
      0.65
    );

    // Active route line draw in
    tl.fromTo(
      laneLineRef.current,
      { strokeDashoffset: 180 },
      { strokeDashoffset: 0, ease: 'none', duration: 0.3 },
      0.65
    );

    // Active route dot slide along path
    tl.fromTo(
      laneDotRef.current,
      { attr: { cx: 10 } },
      { attr: { cx: 190 }, ease: 'none', duration: 0.3 },
      0.65
    );

    // Counter counting up to 82.4k
    const counterObj = { val: 0 };
    tl.to(
      counterObj,
      {
        val: 82.4,
        ease: 'power1.out',
        duration: 0.3,
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.innerText = counterObj.val.toFixed(1);
          }
        },
      },
      0.65
    );

    // Funnel bar fill
    tl.fromTo(
      funnelBarRef.current,
      { width: '0%' },
      { width: '94.2%', ease: 'power2.out', duration: 0.25 },
      0.7
    );

    const handleResize = () => {
      drawFrame(Math.floor(imageSeq.frame));
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [preloadedImages]);

  return (
    <div ref={containerRef} className="hero-wrapper">
      <div ref={pinRef} className="hero-pinned">
        {/* Stark Spaced Mono Typography at start */}
        <div ref={initialTextRef} className="hero-text-initial">
          BIG RIG MARKETING — PORTFOLIO
        </div>

        {/* The video block that scales up to full viewport */}
        <div ref={windowRef} className="hero-video-window">
          <canvas
            ref={canvasRef}
            className="hero-canvas"
            width={1920}
            height={1080}
          />
          {/* Permanent gradient vignette overlay for premium depth */}
          <div className="hero-gradient-tint" />

          {/* Scroll-bound sheer overlay for text legibility */}
          <div ref={overlayRef} className="hero-overlay" />
        </div>

        {/* Central editorial content */}
        <div className="hero-text-content">
          <div ref={headlineRef} className="hero-headline-glass">
            <h1 className="hero-headline">
              Eight Years. Millions in Ad Spend.<br />
              Zero Wasted Spend.
            </h1>
          </div>

          {/* Interactive Form for Bot Integrations (Telegram & WhatsApp Backend) */}
          <div ref={ctaRef} className="hero-form-container">
            <form onSubmit={handleSubmit} className="hero-form">
              <div className="hero-input-row">
                <div className="hero-form-field">
                  <label className="hero-form-label" htmlFor="hero-name">Name</label>
                  <input
                    id="hero-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Acme Enterprise"
                    className="hero-form-input"
                    disabled={formStatus === 'sending' || formStatus === 'success'}
                  />
                </div>
                <div className="hero-form-field">
                  <label className="hero-form-label" htmlFor="hero-contact">Contact (Phone/Email)</label>
                  <input
                    id="hero-contact"
                    name="contact"
                    type="text"
                    required
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 019-9231"
                    className="hero-form-input"
                    disabled={formStatus === 'sending' || formStatus === 'success'}
                  />
                </div>
              </div>

              <div className="hero-form-field">
                <label className="hero-form-label" htmlFor="hero-company">Company / Account Size</label>
                <input
                  id="hero-company"
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="e.g. 50+ Account scale (Optional)"
                  className="hero-form-input"
                  disabled={formStatus === 'sending' || formStatus === 'success'}
                />
              </div>

              {/* Honeypot field for spam bot mitigation */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <label htmlFor="hero-website">Leave this field blank</label>
                <input
                  id="hero-website"
                  name="website"
                  type="text"
                  tabIndex="-1"
                  autoComplete="off"
                  value={formData.website || ''}
                  onChange={handleInputChange}
                />
              </div>

              <button
                type="submit"
                className="hero-form-btn liquid-glass"
                disabled={formStatus === 'sending' || formStatus === 'success'}
              >
                {formStatus === 'sending'
                  ? 'Connecting to Bot APIs...'
                  : formStatus === 'success'
                    ? 'API Connection Ready ✓'
                    : 'Book a meeting'}
              </button>

              {formStatus === 'success' && (
                <div className="hero-form-success">
                  Contact queued. Notification triggered to Telegram handlers.
                </div>
              )}
              {formStatus === 'error' && (
                <div className="hero-form-success" style={{ color: '#ff3b30' }}>
                  Submission failed. Please check local server connectivity.
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right-side telemetry widgets (minimalistic scroll-linked indicators) */}
        <div ref={telemetryRef} className="hero-telemetry-panel">
          <div className="telemetry-item route-tracker">
            <div className="telemetry-header">
              <span className="telemetry-label">Active Campaigns</span>
              <span className="telemetry-status">LIVE</span>
            </div>
            <div className="route-list">
              <div className="route-row">
                <span className="route-code">ADS → FUNNEL</span>
                <span className="route-value">98.4% Eff</span>
              </div>
              <div className="route-row">
                <span className="route-code">TRAFFIC → ROI</span>
                <span className="route-value">99.1% Eff</span>
              </div>
              <div className="route-row">
                <span className="route-code">LEADS → SALES</span>
                <span className="route-value">97.8% Eff</span>
              </div>
            </div>
            {/* SVG Lane visualizer */}
            <svg className="lane-svg" width="100%" height="40" viewBox="0 0 200 40">
              <line x1="10" y1="20" x2="190" y2="20" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 3" />
              <line ref={laneLineRef} x1="10" y1="20" x2="190" y2="20" stroke="var(--color-secondary)" strokeWidth="1.5" strokeDasharray="180" strokeDashoffset="180" />
              <circle cx="10" cy="20" r="3" fill="var(--color-secondary)" />
              <circle ref={laneDotRef} cx="10" cy="20" r="3.5" fill="#fff" style={{ filter: 'drop-shadow(0 0 4px var(--color-secondary))' }} />
            </svg>
          </div>

          <div className="telemetry-item metric-counter">
            <div className="telemetry-header">
              <span className="telemetry-label">Pipeline Yield</span>
            </div>
            <div className="metric-main">
              <span className="metric-number"><span ref={counterRef}>0.0</span>k</span>
              <span className="metric-unit">Qualified Leads</span>
            </div>
          </div>

          <div className="telemetry-item system-log">
            <div className="telemetry-header">
              <span className="telemetry-label">Funnel Vetting</span>
            </div>
            <div className="bar-graph">
              <div className="bar-fill" ref={funnelBarRef}></div>
            </div>
            <div className="funnel-stats">
              <span>Automated Vetting</span>
              <span>94.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
