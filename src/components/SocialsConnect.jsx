import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SocialsConnect() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  
  // Ref for the LinkedIn card
  const liCardRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop: Scroll-linked Parallax and Entry
    mm.add('(min-width: 769px)', () => {
      // 1. Entry Animation
      gsap.fromTo(
        liCardRef.current,
        { opacity: 0, y: 80, scale: 0.9, rotation: -2 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 2. Scroll-linked Parallax: card slides vertically
      gsap.fromTo(
        liCardRef.current,
        { y: 30 },
        {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      // Title & description slide-in
      gsap.fromTo(
        [titleRef.current, descRef.current],
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    });

    // Mobile: Simple sequential entry
    mm.add('(max-width: 768px)', () => {
      gsap.fromTo(
        [titleRef.current, descRef.current, liCardRef.current],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="connect" className="socials-connect-section section">
      <div className="container">
        <div className="socials-connect-grid">
          
          {/* Left Column: Copy & Title */}
          <div className="socials-connect-left">
            <span className="socials-eyebrow">Direct Contact Channels</span>
            <h2 ref={titleRef} className="socials-title">Connect with Big Rig</h2>
            <p ref={descRef} className="socials-text">
              Looking to scale your customer acquisition pipeline or command target market traffic?
              Pick your preferred frequency. Our team is active across all premium networks.
              Click below to initiate immediate synchronization.
            </p>
          </div>

          {/* Right Column: Parallax Social Card with dynamic brand color glow */}
          <div className="socials-connect-right">
            <div className="socials-cards-grid" style={{ display: 'flex', justifyContent: 'flex-start' }}>
              
              {/* LinkedIn Card */}
              <a
                ref={liCardRef}
                href="https://www.linkedin.com/in/bigrigmarketing"
                target="_blank"
                rel="noopener noreferrer"
                className="social-connect-card linkedin-glow"
                style={{ width: '100%', maxWidth: '340px' }}
              >
                <div className="social-icon-wrapper linkedin-icon-bg">
                  {/* LinkedIn Colored Icon */}
                  <svg className="social-colored-svg" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div className="social-card-info">
                  <span className="social-name">LinkedIn Corporate</span>
                  <span className="social-tag">in/bigrigmarketing</span>
                </div>
                <div className="social-card-arrow">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
