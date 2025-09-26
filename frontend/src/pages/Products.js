import React, { useState } from "react";

const Products = () => {
  const [selectedVariant, setSelectedVariant] = useState("All");
  
  const variants = ["All", "Gold", "Platinum", "14kt", "18k", "22k"];
  
  const products = [
    {
      id: 1,
      name: "Backs & Posts",
      description: "Premium quality earring backs and posts designed for secure and comfortable wear. Available in various sizes and finishes.",
      image: "https://images.unsplash.com/photo-1708221269460-fc630272e54d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwZmluZGluZ3N8ZW58MHx8fHwxNzU4ODgzMjI5fDA&ixlib=rb-4.1.0&q=85",
      variants: ["Gold", "Platinum", "14kt", "18k", "22k"],
      category: "Earring Components"
    },
    {
      id: 2,
      name: "South Screw",
      description: "Traditional south Indian style screws for secure jewelry closure. Precision-engineered for smooth operation.",
      image: "https://images.pexels.com/photos/10552043/pexels-photo-10552043.jpeg",
      variants: ["Gold", "Platinum", "14kt", "18k", "22k"],
      category: "Closure Systems"
    },
    {
      id: 3,
      name: "Nose Pin",
      description: "Elegant nose pins crafted with attention to detail. Comfortable and secure for everyday wear.",
      image: "https://images.unsplash.com/photo-1640324227718-f997fe8e9478?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxqZXdlbHJ5JTIwY29tcG9uZW50c3xlbnwwfHx8fDE3NTg4ODMyMzV8MA&ixlib=rb-4.1.0&q=85",
      variants: ["Gold", "14kt", "18k", "22k"],
      category: "Pins & Studs"
    },
    {
      id: 4,
      name: "Fish Locks",
      description: "Secure fish-style locks for necklaces and bracelets. Reliable mechanism with aesthetic appeal.",
      image: "https://images.unsplash.com/photo-1708221269786-7cafa3332970?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHw0fHxqZXdlbHJ5JTIwZmluZGluZ3N8ZW58MHx8fHwxNzU4ODgzMjI5fDA&ixlib=rb-4.1.0&q=85",
      variants: ["Gold", "Platinum", "14kt", "18k", "22k"],
      category: "Clasps & Locks"
    },
    {
      id: 5,
      name: "Lobster Locks",
      description: "Popular lobster claw clasps offering excellent security and ease of use. Available in multiple sizes.",
      image: "https://images.pexels.com/photos/20610617/pexels-photo-20610617.jpeg",
      variants: ["Gold", "Platinum", "14kt", "18k", "22k"],
      category: "Clasps & Locks"
    },
    {
      id: 6,
      name: "Lazer Wire",
      description: "Precision laser-cut wire components for delicate jewelry work. Perfect for intricate designs.",
      image: "https://images.pexels.com/photos/3725730/pexels-photo-3725730.jpeg",
      variants: ["Gold", "Platinum", "14kt", "18k", "22k"],
      category: "Wire & Chain"
    },
    {
      id: 7,
      name: "Jump Rings",
      description: "Essential connectors available in various gauges and diameters. Soldered and unsoldered options available.",
      image: "https://images.pexels.com/photos/10474312/pexels-photo-10474312.jpeg",
      variants: ["Gold", "Platinum", "14kt", "18k", "22k"],
      category: "Connectors"
    }
  ];

  const filteredProducts = selectedVariant === "All" 
    ? products 
    : products.filter(product => product.variants.includes(selectedVariant));

  return (
    <div>
      {/* Header Section */}
      <section className="section-padding-small" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 className="hero-large" style={{ marginBottom: '24px' }}>
              Premium Jewelry Components
            </h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Discover our comprehensive collection of jewelry findings and components, crafted with precision and available in multiple precious metal options.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section style={{ background: 'var(--bg-secondary)', padding: '40px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <h3 className="heading-3" style={{ marginBottom: '24px' }}>Filter by Metal Type</h3>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              flexWrap: 'wrap', 
              gap: '12px' 
            }}>
              {variants.map(variant => (
                <button
                  key={variant}
                  onClick={() => setSelectedVariant(variant)}
                  style={{
                    padding: '12px 20px',
                    border: '1px solid var(--border-medium)',
                    background: selectedVariant === variant ? 'var(--text-primary)' : 'transparent',
                    color: selectedVariant === variant ? 'var(--bg-primary)' : 'var(--text-primary)',
                    borderRadius: '0px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontSize: '14px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
                  }}
                  onMouseOver={(e) => {
                    if (selectedVariant !== variant) {
                      e.target.style.background = 'var(--bg-subtle)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (selectedVariant !== variant) {
                      e.target.style.background = 'transparent';
                    }
                  }}
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-product-showcase">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card hover-lift">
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
                <div style={{ padding: '0 16px 24px' }}>
                  <span className="body-small" style={{ 
                    color: 'var(--text-light)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    {product.category}
                  </span>
                  <h3 className="heading-3" style={{ marginBottom: '12px', marginTop: '8px' }}>
                    {product.name}
                  </h3>
                  <p className="body-regular" style={{ 
                    color: 'var(--text-secondary)', 
                    marginBottom: '16px',
                    lineHeight: '1.6'
                  }}>
                    {product.description}
                  </p>
                  
                  {/* Variants */}
                  <div style={{ marginBottom: '16px' }}>
                    <p className="body-small" style={{ 
                      marginBottom: '8px',
                      color: 'var(--text-meta)',
                      fontWeight: '600'
                    }}>
                      Available in:
                    </p>
                    <div style={{ 
                      display: 'flex', 
                      flexWrap: 'wrap', 
                      gap: '6px'
                    }}>
                      {product.variants.map(variant => (
                        <span 
                          key={variant}
                          style={{
                            fontSize: '11px',
                            padding: '4px 8px',
                            background: 'var(--bg-subtle)',
                            color: 'var(--text-meta)',
                            borderRadius: '0px',
                            border: '1px solid var(--border-light)'
                          }}
                        >
                          {variant}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="btn-secondary" style={{ width: '100%', textAlign: 'center' }}>
                    Inquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section style={{ background: 'var(--bg-secondary)' }} className="section-padding-small">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="hero-medium" style={{ marginBottom: '24px' }}>
            Need Custom Components?
          </h2>
          <p className="body-large" style={{ 
            marginBottom: '32px', 
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 32px'
          }}>
            We also create custom jewelry components to your specifications. Contact us to discuss your unique requirements and get a personalized quote.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a href="/contact" className="btn-primary">
              Get Custom Quote
            </a>
            <a 
              href="https://wa.me/919004814227" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;