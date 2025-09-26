import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact", href: "/contact" }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navigation-header">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" className="navigation-logo">
            Kulin Zaveri
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" style={{ display: 'flex' }}>
            <ul className="navigation-menu">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`navigation-link ${isActive(item.href) ? 'active' : ''}`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="mobile-nav" style={{
            display: 'block',
            paddingTop: '20px',
            borderTop: '1px solid var(--border-light)',
            marginTop: '20px'
          }}>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {navigation.map((item) => (
                <li key={item.name} style={{ marginBottom: '16px' }}>
                  <Link
                    to={item.href}
                    className={`navigation-link ${isActive(item.href) ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <style jsx>{`
        .navigation-header {
          background: var(--bg-primary);
          border-bottom: 1px solid var(--border-light);
          padding: 20px 0;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .navigation-logo {
          font-size: 20px;
          font-weight: 400;
          font-family: 'Crimson Text', serif;
          color: var(--text-primary);
          text-decoration: none;
        }

        .navigation-menu {
          display: flex;
          align-items: center;
          gap: 32px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .navigation-link {
          color: var(--text-primary);
          text-decoration: none;
          font-size: 14px;
          font-weight: 400;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          padding: 12px 0;
          position: relative;
          transition: all 0.2s ease;
        }

        .navigation-link:after {
          content: '';
          position: absolute;
          bottom: 8px;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--text-primary);
          transition: width 0.5s ease-in-out;
        }

        .navigation-link:hover:after,
        .navigation-link.active:after {
          width: 100%;
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            display: none !important;
          }
          
          .mobile-menu-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;