import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    id: 1,
    tag: 'B2B BROKERAGE',
    title: 'Falcon Logistics: Scaling Lead Volume',
    metrics: '+148% Leads / -32% Cost-Per-Lead',
    desc: 'Orchestrated targeted intent search campaigns paired with high-end YouTube video branding to capture and funnel regional shipping carriers directly to Falcon.',
    image: '/assets/case_study_1.png',
  },
  {
    id: 2,
    tag: 'DRIVER ACQUISITION',
    title: 'Titan Fleet: Class-A Recruits',
    metrics: '850+ Vetted Hires / 14d Average Seat Time',
    desc: 'Deployed localized Facebook and Instagram lead acquisition funnels with automated SMS pre-qualification bots, filling vacant fleet seats in record time.',
    image: '/assets/case_study_2.png',
  },
  {
    id: 3,
    tag: 'ENTERPRISE MARKETING',
    title: 'Apex Logistics: Multichannel ROI',
    metrics: '$14.2M Pipeline / 4.8x Ad Spend ROI',
    desc: 'Built a synchronized multichannel branding blueprint across Google, YouTube, and Telegram, capturing commercial shipping contracts and logistics assets.',
    image: '/assets/case_study_3.png',
  },
];

export default function Cases() {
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

    // Desktop Animations
    mm.add('(min-width: 769px)', () => {
      // 1. Cards Entrance: staggered fade and slide up
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 80, scale: 0.95 },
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

      // 2. Parallax Scroll on Case Images: translation inside container
      imagesRef.current.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -15 },
          {
            yPercent: 15,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.case-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    });

    // Mobile Animations: simple sequential entry
    mm.add('(max-width: 768px)', () => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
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
    <section ref={sectionRef} id="cases" className="cases-section section">
      <div className="container">
        
        {/* Section Header */}
        <div className="cases-header">
          <span className="cases-eyebrow">Proven Metrics</span>
          <h2 className="cases-title">Marketing Cases</h2>
          <p className="cases-subtitle">
            Editorial case studies detailing verified acquisition pipelines, B2B lead generation, 
            and scalable carrier recruitment systems.
          </p>
        </div>

        {/* Case Cards Grid */}
        <div className="cases-grid">
          {caseStudies.map((item, idx) => (
            <div
              key={item.id}
              ref={addToCardRefs}
              className="case-card"
            >
              {/* Image Parallax Window */}
              <div className="case-image-wrapper">
                <img
                  ref={addToImageRefs}
                  src={item.image}
                  alt={item.title}
                  className="case-image"
                />
              </div>

              {/* Card Meta Content */}
              <div className="case-content">
                <span className="case-tag">{item.tag}</span>
                <h3 className="case-card-title">{item.title}</h3>
                
                {/* Highlighted metrics badge */}
                <div className="case-metrics-badge">
                  <span className="metrics-icon">⚡</span>
                  <span className="metrics-text">{item.metrics}</span>
                </div>

                <p className="case-description">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
