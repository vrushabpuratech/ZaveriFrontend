import React from "react";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Patel",
      business: "Mumbai Gold House",
      location: "Zaveri Bazaar, Mumbai",
      rating: 5,
      text: "Kulin Zaveri has been our trusted supplier for over 15 years. The quality of their jewelry components is unmatched, and their service is always reliable. Every piece we receive meets our exacting standards.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Priya Sharma",
      business: "Elegant Creations Jewelry",
      location: "Borivali, Mumbai",
      rating: 5,
      text: "The precision and finish of their jump rings and lobster locks are exceptional. As a jewelry designer, I appreciate the attention to detail and the variety of precious metal options they offer.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Amit Joshi",
      business: "Heritage Jewelers",
      location: "Thane, Mumbai",
      rating: 5,
      text: "Their south screws are perfectly engineered - smooth operation and durable construction. The family's commitment to maintaining quality standards for nearly 50 years really shows in every component.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Sneha Kulkarni",
      business: "Artisan Gold Works",
      location: "Dadar, Mumbai",
      rating: 5,
      text: "Kulin provides exactly what we need for our high-end pieces. The 22k gold findings are pure quality, and the delivery is always on time. A partnership we truly value.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Vikram Shah",
      business: "Shah & Sons Jewelers",
      location: "Malad, Mumbai",
      rating: 5,
      text: "The laser wire components are incredibly precise and perfect for our intricate designs. Three generations of our family have worked with the Zaveri family - that speaks to their consistency.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 6,
      name: "Meera Agarwal",
      business: "Contemporary Jewelry Studio",
      location: "Bandra, Mumbai",
      rating: 5,
      text: "Their backs and posts are so comfortable for customers - no complaints about irritation or loosening. Quality that gives us confidence in our finished pieces.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star 
        key={index} 
        size={16} 
        style={{ 
          color: index < rating ? '#333333' : '#bcbbb4',
          fill: index < rating ? '#333333' : 'none'
        }} 
      />
    ));
  };

  return (
    <div>
      {/* Header Section */}
      <section className="section-padding-small" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 className="hero-large" style={{ marginBottom: '24px' }}>
              What Our Clients Say
            </h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Five decades of trust, quality, and partnership. Discover why jewelry makers across Mumbai choose Kulin Zaveri for their component needs.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '40px'
          }}>
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id} 
                style={{
                  background: 'var(--bg-secondary)',
                  padding: '32px',
                  borderRadius: '0px',
                  border: '1px solid var(--border-light)',
                  position: 'relative'
                }}
                className="hover-lift"
              >
                <Quote 
                  size={24} 
                  style={{ 
                    color: 'var(--text-light)', 
                    marginBottom: '16px' 
                  }} 
                />
                
                <p className="body-large" style={{ 
                  marginBottom: '24px',
                  lineHeight: '1.7',
                  color: 'var(--text-primary)'
                }}>
                  "{testimonial.text}"
                </p>
                
                <div style={{ 
                  display: 'flex', 
                  marginBottom: '16px'
                }}>
                  {renderStars(testimonial.rating)}
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  gap: '16px'
                }}>
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }}
                  />
                  <div>
                    <h4 className="heading-3" style={{ marginBottom: '4px' }}>
                      {testimonial.name}
                    </h4>
                    <p className="body-small" style={{ 
                      color: 'var(--text-secondary)',
                      marginBottom: '2px'
                    }}>
                      {testimonial.business}
                    </p>
                    <p className="body-small" style={{ color: 'var(--text-light)' }}>
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ background: 'var(--bg-secondary)' }} className="section-padding-small">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px',
            textAlign: 'center'
          }}>
            <div>
              <h3 className="hero-medium" style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>
                500+
              </h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Satisfied Customers
              </p>
            </div>
            <div>
              <h3 className="hero-medium" style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>
                50
              </h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Years of Excellence
              </p>
            </div>
            <div>
              <h3 className="hero-medium" style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>
                98%
              </h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Customer Satisfaction
              </p>
            </div>
            <div>
              <h3 className="hero-medium" style={{ marginBottom: '8px', color: 'var(--text-primary)' }}>
                100%
              </h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Quality Guaranteed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="hero-medium" style={{ marginBottom: '24px' }}>
            Join Our Family of Satisfied Clients
          </h2>
          <p className="body-large" style={{ 
            marginBottom: '32px', 
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 32px'
          }}>
            Experience the quality and service that has earned us the trust of Mumbai's jewelry community for nearly five decades.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a href="/contact" className="btn-primary">
              Start Your Partnership
            </a>
            <a href="/products" className="btn-secondary">
              View Our Products
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;