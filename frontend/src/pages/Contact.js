import React, { useState } from "react";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    company: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry. We will get back to you soon!');
  };

  return (
    <div>
      {/* Header Section */}
      <section className="section-padding-small" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 className="hero-large" style={{ marginBottom: '24px' }}>
              Get in Touch
            </h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Ready to discuss your jewelry component needs? We're here to help you find the perfect findings for your creations. Reach out to us today.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-two-column">
            {/* Contact Information */}
            <div>
              <h2 className="hero-medium" style={{ marginBottom: '32px' }}>
                Contact Information
              </h2>
              
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '24px' }}>
                  <MapPin size={24} style={{ color: 'var(--text-primary)', marginTop: '4px' }} />
                  <div>
                    <h3 className="heading-3" style={{ marginBottom: '8px' }}>Address</h3>
                    <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                      Sion, Mumbai<br />
                      Maharashtra 400022<br />
                      India
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '24px' }}>
                  <Phone size={24} style={{ color: 'var(--text-primary)', marginTop: '4px' }} />
                  <div>
                    <h3 className="heading-3" style={{ marginBottom: '8px' }}>Phone</h3>
                    <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                      <a 
                        href="tel:+919004814227"
                        style={{ 
                          color: 'var(--text-secondary)', 
                          textDecoration: 'none',
                          transition: 'color 0.2s ease'
                        }}
                        onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
                        onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                      >
                        +91 9004814227
                      </a>
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '24px' }}>
                  <Clock size={24} style={{ color: 'var(--text-primary)', marginTop: '4px' }} />
                  <div>
                    <h3 className="heading-3" style={{ marginBottom: '8px' }}>Business Hours</h3>
                    <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                      Monday - Saturday: 10:00 AM - 7:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <MessageCircle size={24} style={{ color: 'var(--text-primary)', marginTop: '4px' }} />
                  <div>
                    <h3 className="heading-3" style={{ marginBottom: '8px' }}>WhatsApp</h3>
                    <a 
                      href="https://wa.me/919004814227"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ display: 'inline-block' }}
                    >
                      Message us on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div style={{
                background: 'var(--bg-secondary)',
                padding: '40px',
                borderRadius: '0px',
                border: '1px solid var(--border-light)'
              }}>
                <h2 className="hero-medium" style={{ marginBottom: '24px' }}>
                  Send us a Message
                </h2>
                
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '20px' }}>
                    <label 
                      htmlFor="name" 
                      className="body-regular"
                      style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        color: 'var(--text-primary)',
                        fontWeight: '500'
                      }}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '16px',
                        border: '1px solid var(--border-medium)',
                        borderRadius: '0px',
                        background: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        fontSize: '14px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        outline: 'none',
                        transition: 'border-color 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-medium)'}
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label 
                      htmlFor="email" 
                      className="body-regular"
                      style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        color: 'var(--text-primary)',
                        fontWeight: '500'
                      }}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '16px',
                        border: '1px solid var(--border-medium)',
                        borderRadius: '0px',
                        background: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        fontSize: '14px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        outline: 'none',
                        transition: 'border-color 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-medium)'}
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label 
                      htmlFor="contact" 
                      className="body-regular"
                      style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        color: 'var(--text-primary)',
                        fontWeight: '500'
                      }}
                    >
                      Contact Number *
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{
                        padding: '16px 12px',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-medium)',
                        borderRight: 'none',
                        color: 'var(--text-secondary)',
                        fontSize: '14px'
                      }}>
                        +91
                      </span>
                      <input
                        type="tel"
                        id="contact"
                        name="contact"
                        value={formData.contact}
                        onChange={handleInputChange}
                        required
                        placeholder="9004814227"
                        style={{
                          width: '100%',
                          padding: '16px',
                          border: '1px solid var(--border-medium)',
                          borderRadius: '0px',
                          background: 'var(--bg-primary)',
                          color: 'var(--text-primary)',
                          fontSize: '14px',
                          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                          outline: 'none',
                          transition: 'border-color 0.2s ease'
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--border-medium)'}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label 
                      htmlFor="company" 
                      className="body-regular"
                      style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        color: 'var(--text-primary)',
                        fontWeight: '500'
                      }}
                    >
                      Company/Business Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Optional"
                      style={{
                        width: '100%',
                        padding: '16px',
                        border: '1px solid var(--border-medium)',
                        borderRadius: '0px',
                        background: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        fontSize: '14px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        outline: 'none',
                        transition: 'border-color 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-medium)'}
                    />
                  </div>

                  <div style={{ marginBottom: '24px' }}>
                    <label 
                      htmlFor="message" 
                      className="body-regular"
                      style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        color: 'var(--text-primary)',
                        fontWeight: '500'
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows="6"
                      placeholder="Tell us about your jewelry component requirements..."
                      style={{
                        width: '100%',
                        padding: '16px',
                        border: '1px solid var(--border-medium)',
                        borderRadius: '0px',
                        background: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        fontSize: '14px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        outline: 'none',
                        transition: 'border-color 0.2s ease',
                        resize: 'vertical'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-medium)'}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map/Location Section */}
      <section style={{ background: 'var(--bg-secondary)' }} className="section-padding-small">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <h2 className="hero-medium" style={{ marginBottom: '24px' }}>
              Visit Our Location
            </h2>
            <p className="body-large" style={{ 
              marginBottom: '32px', 
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              margin: '0 auto 32px'
            }}>
              Located in the heart of Mumbai's jewelry district, our showroom and workshop are easily accessible. Schedule a visit to see our complete range of components in person.
            </p>
            <div style={{
              background: 'var(--bg-subtle)',
              padding: '60px 40px',
              borderRadius: '0px',
              border: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '300px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <MapPin size={48} style={{ color: 'var(--text-light)', marginBottom: '16px' }} />
                <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
                  Interactive map coming soon
                </p>
                <p className="body-regular" style={{ color: 'var(--text-light)', marginTop: '8px' }}>
                  Sion, Mumbai, Maharashtra 400022
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;