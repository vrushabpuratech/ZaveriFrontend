import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Clock, Users } from "lucide-react";

const Home = () => {
  const featuredProducts = [
    {
      name: "Backs & Posts",
      description: "Premium quality earring backs and posts for secure and comfortable wear.",
      image: "https://images.unsplash.com/photo-1708221269460-fc630272e54d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwZmluZGluZ3N8ZW58MHx8fHwxNzU4ODgzMjI5fDA&ixlib=rb-4.1.0&q=85",
      variants: ["Gold", "Platinum", "14kt", "18k"]
    },
    {
      name: "Jump Rings",
      description: "Essential connectors for all your jewelry making needs, available in multiple sizes.",
      image: "https://images.unsplash.com/photo-1640324227718-f997fe8e9478?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxqZXdlbHJ5JTIwY29tcG9uZW50c3xlbnwwfHx8fDE3NTg4ODMyMzV8MA&ixlib=rb-4.1.0&q=85",
      variants: ["Gold", "Platinum", "14kt", "18k"]
    },
    {
      name: "Lobster Locks",
      description: "Secure and elegant clasps for necklaces and bracelets with smooth operation.",
      image: "https://images.pexels.com/photos/10552043/pexels-photo-10552043.jpeg",
      variants: ["Gold", "Platinum", "14kt", "18k"]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="grid-two-column">
            <div>
              <h1 className="hero-large" style={{ marginBottom: '24px' }}>
                Exquisite Jewelry Components Since 1975
              </h1>
              <p className="body-large" style={{ marginBottom: '32px', color: 'var(--text-secondary)' }}>
                Continuing the legacy of Narendra Zaveri with premium quality findings, components, and accessories for discerning jewelry makers and retailers.
              </p>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <Link to="/products" className="btn-primary">
                  Explore Products
                </Link>
                <Link to="/about" className="btn-secondary">
                  Our Story
                </Link>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img 
                src="https://images.unsplash.com/photo-1667419941709-7db68fe7828f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwY29tcG9uZW50c3xlbnwwfHx8fDE3NTg4ODMyMzV8MA&ixlib=rb-4.1.0&q=85"
                alt="Jewelry Components"
                style={{ 
                  width: '100%', 
                  maxWidth: '500px', 
                  height: '400px', 
                  objectFit: 'cover',
                  borderRadius: '0px'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ background: 'var(--bg-secondary)', padding: '60px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px',
            textAlign: 'center'
          }}>
            <div>
              <Clock size={32} style={{ color: 'var(--text-primary)', margin: '0 auto 16px' }} />
              <h3 className="heading-2" style={{ marginBottom: '8px' }}>50+ Years</h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Experience in jewelry components
              </p>
            </div>
            <div>
              <Award size={32} style={{ color: 'var(--text-primary)', margin: '0 auto 16px' }} />
              <h3 className="heading-2" style={{ marginBottom: '8px' }}>Premium Quality</h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Gold, Platinum, and fine metal varieties
              </p>
            </div>
            <div>
              <Users size={32} style={{ color: 'var(--text-primary)', margin: '0 auto 16px' }} />
              <h3 className="heading-2" style={{ marginBottom: '8px' }}>Trusted</h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                By jewelry makers across Mumbai
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 className="hero-medium" style={{ marginBottom: '16px' }}>
              Featured Components
            </h2>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Discover our most popular jewelry findings and components
            </p>
          </div>

          <div className="grid-product-showcase">
            {featuredProducts.map((product, index) => (
              <div key={index} className="product-card hover-lift">
                <img 
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '280px',
                    objectFit: 'cover',
                    marginBottom: '16px'
                  }}
                />
                <div style={{ padding: '0 16px 16px' }}>
                  <h3 className="heading-3" style={{ marginBottom: '8px' }}>
                    {product.name}
                  </h3>
                  <p className="body-small" style={{ 
                    color: 'var(--text-secondary)', 
                    marginBottom: '12px' 
                  }}>
                    {product.description}
                  </p>
                  <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '4px',
                    marginBottom: '16px'
                  }}>
                    {product.variants.map(variant => (
                      <span 
                        key={variant}
                        style={{
                          fontSize: '10px',
                          padding: '2px 8px',
                          background: 'var(--bg-subtle)',
                          color: 'var(--text-meta)',
                          borderRadius: '0px'
                        }}
                      >
                        {variant}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link to="/products" className="btn-primary">
              View All Products
              <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ background: 'var(--bg-secondary)' }} className="section-padding-small">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="hero-medium" style={{ marginBottom: '24px' }}>
            Ready to Enhance Your Jewelry Collection?
          </h2>
          <p className="body-large" style={{ 
            marginBottom: '32px', 
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 32px'
          }}>
            Contact us today to discuss your jewelry component needs. We're here to help you find the perfect findings for your creations.
          </p>
          <Link to="/contact" className="btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;