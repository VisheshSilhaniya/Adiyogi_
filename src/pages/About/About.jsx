import './About.css';
import { Container } from '../../shared/components/Container';
import { SectionHeader } from '../../shared/components/SectionHeader';
import { Button } from '../../shared/components/Button';

export function About() {
  return (
    <div className="about-page">
      {/* Hero Section - Match Home Page Structure */}
      <section id="home" className="about-hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-pattern"></div>
          <div className="hero-gradient"></div>
        </div>
        <Container className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">About Us</span>
            <h1 className="hero-title">
              A <span className="highlight">Place Where Modern Living Meets Peaceful Surroundings</span>
            </h1>
            <p className="hero-subtitle">
              Adiyogi City is a thoughtfully envisioned residential development located near Patanjali Yogpeeth, Haridwar. Designed to offer a harmonious blend of modern living and peaceful surroundings, our vision is to create a place where families can build their dreams and enjoy a comfortable lifestyle.

              With a focus on well-planned infrastructure, convenient connectivity, and a welcoming environment, Adiyogi City aims to provide more than just a place to live. It represents an opportunity to build a future in one of Uttarakhand's growing locations.

              We believe that a home is not just about four walls; it is about comfort, security, convenience, and a sense of belonging.
            </p>
          </div>
          <div className="hero-image" aria-hidden="true">
            <div className="hero-card featured">
              <div className="card-badge">Featured Township</div>
              <div className="card-image">
                <div className="placeholder-image" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}>
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ opacity: 0.3 }}>
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                </div>
              </div>
              <div className="card-info">
                <h3>Hari Ashray Nagar</h3>
                <p className="location">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '4px'}}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  NH-58, Haridwar, Uttarakhand
                </p>
                <div className="card-details">
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{verticalAlign: 'middle', marginRight: '4px'}}>
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                    200+ Acres
                  </span>
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{verticalAlign: 'middle', marginRight: '4px'}}>
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                      <path d="M2 9l9-7 9 7"/>
                    </svg>
                    2000+ Units
                  </span>
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{verticalAlign: 'middle', marginRight: '4px'}}>
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                    1200+ Families
                  </span>
                </div>
                <div className="card-price">
                  <span className="price">RERA & HRDA Approved</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
        <div className="hero-scroll" aria-hidden="true">
          <span>Scroll Down</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="vision-mission">
        <Container>
          <SectionHeader
            badge="Vision & Mission"
            title="Our Guiding Principles"
            subtitle="Rooted in spirituality, driven by excellence"
          />
          <div className="vm-grid">
            <article className="vm-card vision">
              <div className="vm-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3>Our Vision</h3>
              <p>
                To create a well-planned residential destination that brings together modern infrastructure,
                comfortable living, and a peaceful environment.
              </p>
            </article>
            <article className="vm-card mission">
              <div className="vm-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide thoughtfully planned residential spaces with a focus on quality
                infrastructure, transparency, customer satisfaction, and long-term value.
              </p>
            </article>
            <article className="vm-card values">
              <div className="vm-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <h3>Our Values</h3>
              <p>
                Integrity, transparency, spiritual harmony, sustainable development, and unwavering
                commitment to our residents' happiness. Every decision reflects our dedication to
                these timeless principles.
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* Key Milestones / Statistics */}
      <section className="milestones">
        <div className="milestones-bg" aria-hidden="true"></div>
        <Container>
          <SectionHeader
            badge="Key Milestones"
            title="Our Numbers Speak"
            subtitle="A testament to trust, quality, and community"
            light={true}
          />
          <div className="milestones-grid">
            <div className="milestone-item">
              <span className="milestone-number">200+</span>
              <span className="milestone-label">Acres of Township</span>
              <p className="milestone-desc">Expansive master-planned community with lush green corridors</p>
            </div>
            <div className="milestone-item">
              <span className="milestone-number">2000+</span>
              <span className="milestone-label">Units Sold</span>
              <p className="milestone-desc">High demand and trusted by thousands of happy property owners</p>
            </div>
            <div className="milestone-item">
              <span className="milestone-number">1200+</span>
              <span className="milestone-label">Families Living</span>
              <p className="milestone-desc">Thriving neighborhood enjoying 24x7 gated security & peace</p>
            </div>
            <div className="milestone-item">
              <span className="milestone-number">80+</span>
              <span className="milestone-label">Commercial Units</span>
              <p className="milestone-desc">Operational retail market catering to daily community essentials</p>
            </div>
          </div>
        </Container>
      </section>

      {/* What We Offer / Property Types */}
      <section className="offerings">
        <Container>
          <SectionHeader
            badge="What We Offer"
            title="Comprehensive Portfolio"
            subtitle="Thoughtfully curated properties for end-users and investors"
          />
          <div className="offerings-grid">
            <article className="offering-card">
              <div className="offering-image">
                <div className="image-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="offering-icon">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                </div>
                <span className="offering-badge">Available</span>
              </div>
              <div className="offering-content">
                <h3>Residential Plots</h3>
                <p className="offering-desc">100 Gaj to 250 Gaj</p>
                <p>Prime freehold plots with wide road frontage, ready for immediate registry and construction of your dream home.</p>
                <ul className="offering-features">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Wide road frontage
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Immediate registry
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Ready for construction
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Clear titles
                  </li>
                </ul>
              </div>
            </article>
            <article className="offering-card featured">
              <div className="offering-image">
                <div className="image-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="offering-icon">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                    <path d="M2 9l9-7 9 7"/>
                  </svg>
                </div>
                <span className="offering-badge featured-badge">Premium</span>
              </div>
              <div className="offering-content">
                <h3>Independent Houses / Villas</h3>
                <p className="offering-desc">Luxury Living Spaces</p>
                <p>Elegantly designed standalone villas built with high-grade materials, ventilation, natural sunlight, and private parking.</p>
                <ul className="offering-features">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    High-grade materials
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Natural ventilation
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Private parking
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Premium finishes
                  </li>
                </ul>
              </div>
            </article>
            <article className="offering-card">
              <div className="offering-image">
                <div className="image-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="offering-icon">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M9 3v18M15 3v18"/>
                    <path d="M3 9h18M3 15h18"/>
                  </svg>
                </div>
                <span className="offering-badge">Investment</span>
              </div>
              <div className="offering-content">
                <h3>Commercial Shops</h3>
                <p className="offering-desc">Retail & Office Spaces</p>
                <p>Strategically located commercial complexes within the township catering to 1200+ residing families and tourists.</p>
                <ul className="offering-features">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    High footfall location
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Ready customer base
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Prime visibility
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Growth potential
                  </li>
                </ul>
              </div>
            </article>
            <article className="offering-card">
              <div className="offering-image">
                <div className="image-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="offering-icon">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <span className="offering-badge">Included</span>
              </div>
              <div className="offering-content">
                <h3>Township Amenities</h3>
                <p className="offering-desc">Holistic Ecosystem</p>
                <p>A self-sustaining ecosystem with on-site schools, temples, lush green landscaped parks, community center, and open gym.</p>
                <ul className="offering-features">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Schools up to 8th grade
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Temples on-site
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Landscaped parks
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Community center
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* Why Choose / Township Advantages */}
      <section className="advantages">
        <Container>
          <SectionHeader
            badge="Why Choose Us"
            title="Township Advantage"
            subtitle="A side-by-side breakdown of approvals, infrastructure, and unmatched security"
          />
          <div className="advantages-table">
            <div className="table-header">
              <div className="col-feature">Key Feature</div>
              <div className="col-standard">Township Standard</div>
              <div className="col-benefit">Detailed Benefit</div>
              <div className="col-status">Status</div>
            </div>
            <div className="table-row">
              <div className="col-feature">Legal Clearances & Approvals</div>
              <div className="col-standard">RERA & HRDA Approved</div>
              <div className="col-benefit">100% legal, government-recognized township guaranteeing safe investment and hassle-free bank financing</div>
              <div className="col-status"><span className="status-badge approved">Fully Approved</span></div>
            </div>
            <div className="table-row">
              <div className="col-feature">Security & Surveillance</div>
              <div className="col-standard">Gated Community 24x7</div>
              <div className="col-benefit">Manned security check-posts, boundary wall enclosure, and full CCTV surveillance throughout key avenues</div>
              <div className="col-status"><span className="status-badge active">24x7 Active</span></div>
            </div>
            <div className="table-row">
              <div className="col-feature">Essential Utilities</div>
              <div className="col-standard">Uninterrupted Water & Power</div>
              <div className="col-benefit">Dedicated water supply lines, deep borewells, power backup infrastructure, and street illumination</div>
              <div className="col-status"><span className="status-badge available">24x7 Available</span></div>
            </div>
            <div className="table-row">
              <div className="col-feature">Road & Sewage Infrastructure</div>
              <div className="col-standard">25-30 Feet Wide Roads</div>
              <div className="col-benefit">Wide paved roads with underground sewerage network, stormwater drainage, and pedestrian pathways</div>
              <div className="col-status"><span className="status-badge built">Built to Spec</span></div>
            </div>
            <div className="table-row">
              <div className="col-feature">Green Environment & Spirituality</div>
              <div className="col-standard">Parks, Greenery & Temple</div>
              <div className="col-benefit">Lush gardens, fresh pollution-free air, serene views, and in-township Hindu temple for daily devotion</div>
              <div className="col-status"><span className="status-badge eco">Eco-Serene</span></div>
            </div>
            <div className="table-row">
              <div className="col-feature">Education Access</div>
              <div className="col-standard">School up to 8th Grade</div>
              <div className="col-benefit">On-site primary education, with major reputed international schools and colleges within 1-2 km radius</div>
              <div className="col-status"><span className="status-badge nearby">On-Site & Nearby</span></div>
            </div>
            <div className="table-row">
              <div className="col-feature">Community Track Record</div>
              <div className="col-standard">1200+ Settled Families</div>
              <div className="col-benefit">Active, vibrant community already living peacefully with operational daily market and social infrastructure</div>
              <div className="col-status"><span className="status-badge proven">Proven</span></div>
            </div>
          </div>
        </Container>
      </section>

      {/* Spiritual Location */}
      <section className="spiritual-location">
        <Container>
          <SectionHeader
            badge="Sacred Location"
            title="Haridwar Spiritual Hub"
            subtitle="Where divinity meets connectivity"
          />
          <div className="location-grid">
            <div className="location-content">
              <div className="location-highlight">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="highlight-icon">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                  <path d="M12 6v12M6 12h12"/>
                </svg>
                <div>
                  <h3>Serenity of Ganga</h3>
                  <p>Experience the divine energy of Haridwar's ghats and the sacred Ganga, just minutes away from your home.</p>
                </div>
              </div>
              <div className="location-highlight">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="highlight-icon">
                  <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
                <div>
                  <h3>NH-58 Corridor</h3>
                  <p>Prime connectivity on NH-58, right behind Patanjali Yogpeeth — easy access to Delhi, Dehradun, and Rishikesh.</p>
                </div>
              </div>
              <div className="location-highlight">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="highlight-icon">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                <div>
                  <h3>Near Spiritual Landmarks</h3>
                  <p>Close to Acharyakulam, Patanjali Yogpeeth, and major ashrams — live surrounded by spiritual wisdom.</p>
                </div>
              </div>
              <div className="location-address">
                <h4>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  Registered Office
                </h4>
                <p>Adiyogi City Haridwar</p>
<p>Near Patanjali Yogpeeth Phase 2,</p>
<p>Aroma Ayurvedic Medical College,</p>
<p>NH-334, Delhi–Haridwar Highway,</p>
<p>Haridwar, Uttarakhand – 249405, India.</p>
              </div>
            </div>
            <div className="location-map">
              <div className="map-placeholder">
                <div className="map-content">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="map-icon">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <h4>Interactive Map</h4>
                  <p>Google Maps Location</p>
                  <Button variant="outline" className="map-btn">Open in Maps</Button>
                </div>
              </div>
              <div className="site-timing">
                <h4>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '8px'}}>
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                  Site Visit Timings
                </h4>
                <p>Open 7 Days (9:00 AM – 6:30 PM)</p>
                <Button variant="primary" className="visit-btn">Book Site Pick-Up</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <Container>
          <SectionHeader
            badge="Frequently Asked"
            title="Got Questions? We Have Answers"
            subtitle="Everything you need to know about purchasing, approvals, and lifestyle"
          />
          <div className="faq-grid">
            <details className="faq-item">
              <summary>
                <span>Is the township RERA and HRDA approved?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Yes. The township is fully RERA and HRDA approved, making it a legally secure choice for both end-use and investment. All phases have valid registration numbers.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>Who is behind this township?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Founded under the vision of dedicated leadership committed to merging Haridwar's spiritual atmosphere with modern infrastructure. The project is backed by all necessary government approvals.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>How big is the township and how many families live here?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Spread across 200+ acres with 1200+ families currently residing. It's a thriving community with 24x7 gated security, operational markets, and a vibrant neighborhood.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>What can I buy in the township?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Residential plots (100-250 Gaj), independent houses/villas, and commercial shops. All properties come with clear titles and are ready for immediate registry.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>What makes this township different from others in Haridwar?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Unique combination of RERA & HRDA approval, 200+ acre masterplan, on-site temple & school, 24x7 utilities, wide concrete roads, and a proven community of 1200+ families.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>Where exactly is the township located?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Located on NH-58, Haridwar, Uttarakhand, right behind Patanjali Yogpeeth. Prime connectivity with easy access to major spiritual landmarks and highways.</p>
            </details>
          </div>
        </Container>
      </section>

      {/* RERA Registration Details */}
      <section className="rera-details">
        <Container>
          <div className="rera-content">
            <h3>Project Registration Numbers (Haridwar, Uttarakhand)</h3>
            <div className="rera-phases">
              <span>Phase 1: UKREP07180000275</span>
              <span>Phase 2: UKREP06190000302</span>
              <span>Phase 3: UKREP03200000334</span>
              <span>Phase 5: UKREP08190000307</span>
              <span>Phase 6: UKREP10190000315</span>
              <span>Phase 7: UKREP06220000415</span>
            </div>
            <p className="disclaimer">
              Information provided is for reference and subject to HRDA & RERA compliance guidelines.
            </p>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <Container>
          <div className="cta-content">
            <h2 className="cta-title">Ready to Discover Your Perfect Property?</h2>
            <p className="cta-subtitle">
              Join over 1200+ satisfied families living in Uttarakhand's most promising RERA & HRDA approved township.
              Let our experts guide you to the right investment.
            </p>
            <div className="cta-actions">
              <Button variant="primary" size="lg">Get Free Consultation</Button>
              <Button variant="outline" size="lg">Browse Properties</Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default About;