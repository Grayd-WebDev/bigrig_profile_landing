import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact: email,
          name: 'Newsletter Lead',
          company: 'N/A',
          source: 'Footer Form',
          website: website,
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
        setWebsite('');
      } else {
        setStatus('error');
      }
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      console.error('API error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <footer id="footer" className="footer-section section">
      <div className="container">
        <div className="footer-grid">
          {/* Left Element: Email Form */}
          <div className="footer-left">
            <h3 className="footer-cta-text">Let's build your marketing rig.</h3>
            <form onSubmit={handleSubmit} className="footer-form-wrapper">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address _________"
                className="footer-input-line"
                disabled={status === 'submitting' || status === 'success'}
                required
              />
              {/* Honeypot field for spam bot mitigation */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <label htmlFor="footer-website">Leave this field blank</label>
                <input
                  id="footer-website"
                  name="website"
                  type="text"
                  tabIndex="-1"
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {/* Active Indicator Dot */}
              <div className="footer-form-dot" />

              {/* Submit button appearing on focus / type */}
              <button
                type="submit"
                className="footer-submit-btn"
                disabled={status === 'submitting' || status === 'success'}
              >
                {status === 'submitting'
                  ? 'Sending'
                  : status === 'success'
                    ? 'Ready'
                    : status === 'error'
                      ? 'Error'
                      : 'Submit'}
              </button>
            </form>

            {status === 'success' && (
              <p style={{ fontSize: '13px', color: 'var(--color-secondary)', marginTop: '8px' }}>
                Pipeline strategy request registered. We will reach out shortly.
              </p>
            )}
            {status === 'error' && (
              <p style={{ fontSize: '13px', color: '#ff3b30', marginTop: '8px' }}>
                Submission failed. Please check local server connectivity.
              </p>
            )}
          </div>

          {/* Right Element: Directories */}
          <div className="footer-right">
            {/* Agency Profile */}
            <div>
              <div className="footer-dir-title">Profile</div>
              <ul className="footer-dir-links">
                <li>
                  <a href="#services" className="footer-dir-link">
                    Agency Profile
                  </a>
                </li>
                <li>
                  <a href="#services" className="footer-dir-link">
                    Our Strategy
                  </a>
                </li>
                <li>
                  <a href="#about" className="footer-dir-link">
                    B2B Case Studies
                  </a>
                </li>
                <li>
                  <a href="#about" className="footer-dir-link">
                    Operations
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <div className="footer-dir-title">Legal</div>
              <ul className="footer-dir-links">
                <li>
                  <a href="#" className="footer-dir-link">
                    Terms of Use
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-dir-link">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-dir-link">
                    Regulatory Compliance
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <div className="footer-dir-title">Connect</div>
              <ul className="footer-dir-links">
                <li>
                  <a href="mailto:info@bigrigmarketing.com" className="footer-dir-link">
                    Email Direct
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/bigrigmarketing" target="_blank" rel="noopener noreferrer" className="footer-dir-link">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://t.me/dbvldv" target="_blank" rel="noopener noreferrer" className="footer-dir-link">
                    Telegram Direct
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Stark Footer Bottom */}
        <div className="footer-bottom">
          <div className="logo-container">
            <img
              src="/assets/logo.png"
              alt="Big Rig Marketing LLC"
              className="logo-img"
              style={{ filter: 'grayscale(1)', opacity: 0.8 }}
            />
            <span className="brand-name" style={{ fontSize: '12px' }}>
              Big Rig Marketing
            </span>
          </div>
          <div className="footer-copyright">
            © {new Date().getFullYear()} Big Rig Marketing LLC. All rights reserved. Zero wasted spend.
          </div>
        </div>
      </div>
    </footer>
  );
}
