import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WhyUs() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const columnsRef = useRef([]);

  columnsRef.current = [];

  const addColumnRef = (el) => {
    if (el && !columnsRef.current.includes(el)) {
      columnsRef.current.push(el);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const mm = gsap.matchMedia();

    // 1. Desktop: Pinned scroll storytelling reveal
    mm.add('(min-width: 1025px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 72px', // Pin just below the fixed navbar
          end: '+=1200',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Reveal Title
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );

      // Draw top border of the grid using clip-path
      const grid = containerRef.current.querySelector('.whyus-grid');
      if (grid) {
        tl.fromTo(
          grid,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power2.inOut' },
          '-=0.5'
        );
      }

      // Animate columns sequentially
      columnsRef.current.forEach((col, idx) => {
        const bgNum = col.querySelector('.whyus-bg-num');
        const content = col.querySelector('.whyus-col-content');

        // Reveal the column base and boundary border
        tl.fromTo(
          col,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          idx === 0 ? '-=0.2' : '-=0.5'
        );

        // Pop in the large background number
        if (bgNum) {
          tl.fromTo(
            bgNum,
            { scale: 0.8, opacity: 0, y: 20 },
            { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' },
            '-=0.6'
          );
        }

        // Slide/fade in column headers and body text
        if (content) {
          tl.fromTo(
            content,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
            '-=0.4'
          );
        }

        // Apply subtle parallax movement to the number as the section unpins
        if (bgNum) {
          tl.to(
            bgNum,
            { y: 35, duration: 0.8, ease: 'none' },
            '-=0.2'
          );
        }
      });
    });

    // 2. Mobile/Tablet: Scrubbing reveal without pinning
    mm.add('(max-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          end: 'bottom 85%',
          scrub: 1,
        },
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, ease: 'power2.out' }
      );

      columnsRef.current.forEach((col) => {
        const bgNum = col.querySelector('.whyus-bg-num');
        const content = col.querySelector('.whyus-col-content');

        tl.fromTo(
          col,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, ease: 'power2.out' },
          '-=0.3'
        );

        if (bgNum) {
          tl.fromTo(
            bgNum,
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, ease: 'power2.out' },
            '-=0.4'
          );
        }

        if (content) {
          tl.fromTo(
            content,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, ease: 'power2.out' },
            '-=0.3'
          );
        }
      });
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => {
        if (
          t.vars.trigger &&
          typeof t.vars.trigger.className === 'string' &&
          t.vars.trigger.className.includes('whyus-')
        ) {
          t.kill();
        }
      });
    };
  }, []);

  return (
    <section ref={containerRef} id="about" className="whyus-section section">
      <div className="container" style={{ position: 'relative', zIndex: 4 }}>
        {/* Editorial Section Header */}
        <div className="whyus-header">
          <h2 ref={titleRef} className="whyus-title">
            Built for Global Scale
          </h2>
        </div>

        {/* Three-column layout separated by vertical lines */}
        <div className="whyus-grid">
          {/* Pillar 1 */}
          <div ref={addColumnRef} className="whyus-column">
            <div className="whyus-bg-num">08</div>
            <div className="whyus-col-content">
              <h3 className="whyus-col-title">8 Years Active</h3>
              <p className="whyus-col-text">
                Refining digital performance ad funnels daily through shifting market dynamics,
                competitive landscapes, and evolving consumer behaviors.
              </p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div ref={addColumnRef} className="whyus-column">
            <div className="whyus-bg-num">00</div>
            <div className="whyus-col-content">
              <h3 className="whyus-col-title">Data-Driven Vetting</h3>
              <p className="whyus-col-text">
                Building automated pre-qualification workflows so sales and operations teams
                only interface with highly qualified, intent-verified prospects.
              </p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div ref={addColumnRef} className="whyus-column">
            <div className="whyus-bg-num">01</div>
            <div className="whyus-col-content">
              <h3 className="whyus-col-title">Niche Authority</h3>
              <p className="whyus-col-text">
                Operating exclusively within high-value enterprise business niches, digital
                services, and specialized commercial markets. Depth over breadth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
