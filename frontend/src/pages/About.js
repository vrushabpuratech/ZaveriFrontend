import React from "react";
import { Award, Clock, Heart, Star } from "lucide-react";

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="grid-two-column">
            <div>
              <h1 className="hero-large" style={{ marginBottom: '24px' }}>
                A Legacy of Excellence Since 1975
              </h1>
              <p className="body-large" style={{ marginBottom: '24px', color: 'var(--text-secondary)' }}>
                Founded by my grandfather Narendra Zaveri in 1975, our family business has been at the heart of Mumbai's jewelry industry for nearly five decades.
              </p>
              <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
                Today, I continue this proud tradition, growing the business while keeping the legacy alive through unwavering commitment to quality and craftsmanship.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img 
                src="https://images.pexels.com/photos/20610617/pexels-photo-20610617.jpeg"
                alt="Kulin Zaveri Heritage"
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

      {/* Mission Section */}
      <section style={{ background: 'var(--bg-secondary)' }} className="section-padding-small">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="hero-medium" style={{ marginBottom: '24px' }}>
              Our Mission
            </h2>
            <p className="body-large" style={{ 
              color: 'var(--text-secondary)', 
              lineHeight: '1.8',
              marginBottom: '32px'
            }}>
              To provide the finest quality jewelry components and findings to craftsmen, retailers, and manufacturers across India. We believe that every piece of jewelry deserves the highest quality foundations, and we're committed to delivering precisely that through our carefully curated selection of premium components.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="container">
          <h2 className="hero-medium" style={{ textAlign: 'center', marginBottom: '80px' }}>
            Our Core Values
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '40px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <Heart size={40} style={{ color: 'var(--text-primary)', margin: '0 auto 20px' }} />
              <h3 className="heading-2" style={{ marginBottom: '16px' }}>Heritage</h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Honoring five decades of family tradition while embracing modern techniques and innovations in jewelry component manufacturing.
              </p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <Award size={40} style={{ color: 'var(--text-primary)', margin: '0 auto 20px' }} />
              <h3 className="heading-2" style={{ marginBottom: '16px' }}>Quality</h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Every component meets the highest standards of craftsmanship, from precious metals to precise engineering and finishing.
              </p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <Star size={40} style={{ color: 'var(--text-primary)', margin: '0 auto 20px' }} />
              <h3 className="heading-2" style={{ marginBottom: '16px' }}>Excellence</h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Continuous improvement in our processes, products, and service to exceed our customers' expectations consistently.
              </p>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <Clock size={40} style={{ color: 'var(--text-primary)', margin: '0 auto 20px' }} />
              <h3 className="heading-2" style={{ marginBottom: '16px' }}>Reliability</h3>
              <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                Dependable partnerships built on trust, timely delivery, and consistent quality that our clients can count on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section style={{ background: 'var(--bg-secondary)' }} className="section-padding">
        <div className="container">
          <h2 className="hero-medium" style={{ textAlign: 'center', marginBottom: '80px' }}>
            Our Journey
          </h2>
          
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gap: '40px'
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                gap: '24px',
                alignItems: 'start'
              }}>
                <div style={{
                  background: 'var(--text-primary)',
                  color: 'var(--bg-primary)',
                  padding: '16px',
                  textAlign: 'center',
                  borderRadius: '0px'
                }}>
                  <span className="body-regular" style={{ fontWeight: '600' }}>1975</span>
                </div>
                <div>
                  <h3 className="heading-3" style={{ marginBottom: '8px' }}>Foundation</h3>
                  <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                    Narendra Zaveri establishes the business in Mumbai's jewelry district, beginning with a focus on quality findings and components.
                  </p>
                </div>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                gap: '24px',
                alignItems: 'start'
              }}>
                <div style={{
                  background: 'var(--text-primary)',
                  color: 'var(--bg-primary)',
                  padding: '16px',
                  textAlign: 'center',
                  borderRadius: '0px'
                }}>
                  <span className="body-regular" style={{ fontWeight: '600' }}>1990s</span>
                </div>
                <div>
                  <h3 className="heading-3" style={{ marginBottom: '8px' }}>Growth & Expansion</h3>
                  <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                    Expanding product range to include premium precious metal components, establishing relationships with leading jewelry manufacturers.
                  </p>
                </div>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                gap: '24px',
                alignItems: 'start'
              }}>
                <div style={{
                  background: 'var(--text-primary)',
                  color: 'var(--bg-primary)',
                  padding: '16px',
                  textAlign: 'center',
                  borderRadius: '0px'
                }}>
                  <span className="body-regular" style={{ fontWeight: '600' }}>2020s</span>
                </div>
                <div>
                  <h3 className="heading-3" style={{ marginBottom: '8px' }}>Next Generation</h3>
                  <p className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                    Under new leadership, continuing the legacy while embracing modern techniques and expanding our reach to serve a wider clientele.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-two-column">
            <div>
              <h2 className="hero-medium" style={{ marginBottom: '24px' }}>
                Located in Mumbai's Jewelry Heart
              </h2>
              <p className="body-large" style={{ 
                marginBottom: '24px', 
                color: 'var(--text-secondary)' 
              }}>
                Our workshop and showroom are strategically located in Sion, Mumbai, providing easy access to the city's extensive jewelry manufacturing network.
              </p>
              <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
                This prime location allows us to serve both local craftsmen and clients from across Maharashtra with efficient delivery and personalized service.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img 
                src="https://images.pexels.com/photos/3725730/pexels-photo-3725730.jpeg"
                alt="Mumbai Jewelry District"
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
    </div>
  );
};

export default About;