import React from "react";

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-light)',
      padding: '60px 0 40px 0'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          {/* Brand Section */}
          <div>
            <h3 className="heading-3" style={{ marginBottom: '16px' }}>Kulin Zaveri</h3>
            <p className="body-regular" style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Premium jewelry components and findings since 1975. Continuing the legacy of excellence in craftsmanship.
            </p>
            <a 
              href="https://wa.me/919004814227" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="heading-3" style={{ marginBottom: '16px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Home', 'About', 'Products', 'Testimonials', 'Contact'].map(link => (
                <li key={link} style={{ marginBottom: '8px' }}>
                  <a 
                    href={`/${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`}
                    className="body-regular"
                    style={{ 
                      color: 'var(--text-secondary)', 
                      textDecoration: 'none',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
                    onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="heading-3" style={{ marginBottom: '16px' }}>Contact Information</h4>
            <div className="body-regular" style={{ color: 'var(--text-secondary)' }}>
              <p style={{ marginBottom: '8px' }}>Sion, Mumbai</p>
              <p style={{ marginBottom: '8px' }}>Maharashtra 400022</p>
              <p style={{ marginBottom: '8px' }}>Phone: +91 9004814227</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid var(--border-light)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <p className="body-small">
            © 2025 Kulin Zaveri. All rights reserved.
          </p>
          <p className="body-small">
            Established 1975 by Narendra Zaveri
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;