import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const workItems = [
  {
    id: 1,
    tag: 'ENTERPRISE PORTAL',
    title: 'Nexus Freight Corporate Terminal',
    desc: 'High-converting carrier marketing landing page optimized for commercial shipping sales, automated routing calculations, and B2B carrier contracts.',
    image: '/assets/portfolio_web_1.png',
  },
  {
    id: 2,
    tag: 'DISPATCH CONTROL',
    title: 'Logistics Command Dashboard',
    desc: 'Real-time dispatcher operations platform displaying active shipping lanes, fleet statuses, driver tracking maps, and freight efficiency metrics.',
    image: '/assets/portfolio_web_2.png',
  },
  {
    id: 3,
    tag: 'DRIVER ONBOARDING',
    title: 'Drive Connect Recruitment Hub',
    desc: 'Mobile-first driver registration and license submission app, featuring automated background checks and instant pipeline routing.',
    image: '/assets/portfolio_web_3.png',
  },
];

export default function Portfolio() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const imagesRef = useRef([]);

  cardsRef.current = [];
  imagesRef.current = [];

  const addToCardRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const addToImageRefs = (el) => {
    if (el && !imagesRef.current.includes(el)) {
      imagesRef.current.push(el);
    }
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop: Scroll-linked staggers & parallax scroll
    mm.add('(min-width: 769px)', () => {
      // 1. Cards entrance animation
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 70, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.2,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 2. Mock Website Image Parallax Scroll
      imagesRef.current.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.portfolio-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    });

    // Mobile: Simple staggered entry
    mm.add('(max-width: 768px)', () => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.7,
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
    <section ref={sectionRef} id="portfolio" className="portfolio-section section">
      <div className="container">
        
        {/* Section Header */}
        <div className="portfolio-header">
          <span className="portfolio-eyebrow">Product Engineering</span>
          <h2 className="portfolio-title">Websites We Build</h2>
          <p className="portfolio-subtitle">
            Premium corporate platforms, dispatcher SaaS dashboards, and candidate onboarding applications 
            custom-designed and optimized for the logistics and transportation sector.
          </p>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="portfolio-grid">
          {workItems.map((item) => (
            <div
              key={item.id}
              ref={addToCardRefs}
              className="portfolio-card"
            >
              {/* Image Parallax Window */}
              <div className="portfolio-image-wrapper">
                <img
                  ref={addToImageRefs}
                  src={item.image}
                  alt={item.title}
                  className="portfolio-image"
                />
              </div>

              {/* Card Contents */}
              <div className="portfolio-content">
                <span className="portfolio-tag">{item.tag}</span>
                <h3 className="portfolio-card-title">{item.title}</h3>
                <p className="portfolio-description">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
