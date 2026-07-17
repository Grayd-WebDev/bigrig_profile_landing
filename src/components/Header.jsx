import { useState, useRef, useEffect } from 'react';

export default function Header() {
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
    scale: 0.9,
  });
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  
  const navRef = useRef(null);

  // Monitor scroll to adjust transparency/floating depth and back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ScrollSpy: observe sections to update active state
  useEffect(() => {
    const sections = ['services', 'about', 'connect'];
    const observers = [];

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // detects when section is prominent in viewport
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    // Also handle case where we are at the top of the page
    const handleScrollTopDetect = () => {
      if (window.scrollY < 100) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleScrollTopDetect);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTopDetect);
    };
  }, []);

  // Update sliding indicator position based on active section (when not hovering)
  useEffect(() => {
    if (!navRef.current || isHovered) return;

    const activeLink = navRef.current.querySelector(`a[href="#${activeSection}"]`);
    if (activeLink) {
      setIndicatorStyle({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
        scale: 1,
      });
    } else {
      setIndicatorStyle({
        left: 0,
        width: 0,
        opacity: 0,
        scale: 0.9,
      });
    }
  }, [activeSection, isHovered]);

  const handleMouseEnter = (e) => {
    const el = e.currentTarget;
    setIndicatorStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
      scale: 1,
    });
  };

  const handleMouseLeave = () => {
    // Left-over mouse reset handled by container mouse leave
  };

  const handleContainerMouseLeave = () => {
    setIsHovered(false);
  };

  const handleContainerMouseEnter = () => {
    setIsHovered(true);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`header-nav ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'menu-open' : ''}`}>
        <div className="logo-container">
          <img
            src="/assets/logo.png"
            alt="Big Rig Marketing Logo"
            className="logo-img"
          />
          <span className="brand-name">Big Rig Marketing</span>
        </div>

        {/* Desktop Navigation Link Menu */}
        <nav
          className="nav-links"
          ref={navRef}
          onMouseEnter={handleContainerMouseEnter}
          onMouseLeave={handleContainerMouseLeave}
        >
          {/* Sliding Liquid Glass Indicator */}
          <div
            className="nav-indicator"
            style={{
              transform: `translateX(${indicatorStyle.left}px) scale(${indicatorStyle.scale})`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity,
            }}
          />

          <a
            href="#services"
            className={`nav-link ${activeSection === 'services' && !isHovered ? 'active' : ''}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Services
          </a>
          {/* <a
            href="#cases"
            className={`nav-link ${activeSection === 'cases' && !isHovered ? 'active' : ''}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Cases
          </a> */}
          {/* <a
            href="#portfolio"
            className={`nav-link ${activeSection === 'portfolio' && !isHovered ? 'active' : ''}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Portfolio
          </a> */}
          <a
            href="#about"
            className={`nav-link ${activeSection === 'about' && !isHovered ? 'active' : ''}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Why Us
          </a>
          <a
            href="#connect"
            className={`nav-link ${activeSection === 'connect' && !isHovered ? 'active' : ''}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Connect
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle Menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Mobile Drawer Dropdown */}
        <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
          <nav className="mobile-nav-links">
            <a href="#services" className="mobile-nav-link" onClick={closeMobileMenu}>
              Services
            </a>
            {/* <a href="#cases" className="mobile-nav-link" onClick={closeMobileMenu}>
              Cases
            </a> */}
            {/* <a href="#portfolio" className="mobile-nav-link" onClick={closeMobileMenu}>
              Portfolio
            </a> */}
            <a href="#about" className="mobile-nav-link" onClick={closeMobileMenu}>
              Why Us
            </a>
            <a href="#connect" className="mobile-nav-link" onClick={closeMobileMenu}>
              Connect
            </a>
          </nav>
        </div>
      </header>

      {/* Floating Back to Top Button */}
      <button
        className={`back-to-top-btn ${isScrolled ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to Top"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </>
  );
}
