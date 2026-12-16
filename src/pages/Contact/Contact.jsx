import './Contact.css';
import { Container } from '../../shared/components/Container';
import { SectionHeader } from '../../shared/components/SectionHeader';
import { Button } from '../../shared/components/Button';

export function Contact() {
  return (
    <div className="contact-page">
      {/* Hero Section - Match Home Page Structure */}
      <section id="home" className="contact-hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-pattern"></div>
          <div className="hero-gradient"></div>
        </div>
        <Container className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">Contact Us</span>
            <h1 className="hero-title">
              Get in <span className="highlight">Touch</span>
            </h1>
            <p className="hero-subtitle">
              Have questions about plots, pricing, or a site visit? We're here to help.
              Fill out the form and our township advisors will assist you.
            </p>
            <div className="hero-contact-quick">
              <div className="quick-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="quick-icon">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
                <div>
                  <span className="quick-label">Call Us</span>
                  <a href="tel:+9193248166">+91 93248 16666</a>
                </div>
              </div>
              <div className="quick-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="quick-icon">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.432-.074-.149-.272-.198-.57-.198z"/>
                </svg>
                <div>
                  <span className="quick-label">WhatsApp</span>
                  <a href="https://wa.me/9193248166" target="_blank" rel="noopener noreferrer">+91 93248 16666</a>
                </div>
              </div>
              <div className="quick-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="quick-icon">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <div>
                  <span className="quick-label">Email</span>
                  <a href="mailto:adiyogicityharidwar@gmail.com">adiyogicityharidwar@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form in Hero - Match Home Page Hero Card */}
          <div className="hero-image" aria-hidden="true">
            <div className="hero-form-section">
              <div className="form-card">
                <div className="form-header">
                  <span className="form-badge">Enquiry Form</span>
                  <h2>Schedule Your Visit</h2>
                  <p>Fill in your details and our advisors will assist you with plot plans and site visits.</p>
                </div>
                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="interest">What are you looking for? *</label>
                      <select id="interest" name="interest" required>
                        <option value="">Select Property Type</option>
                        <option value="plot">Residential Plot (100-250 Gaj)</option>
                        <option value="villa">Independent House / Villa</option>
                        <option value="commercial">Commercial Shop</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="name">Your Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="mobile">Mobile No. (10 digits) *</label>
                      <input
                        type="tel"
                        id="mobile"
                        name="mobile"
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="city">City *</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        placeholder="Your city"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field full-width">
                      <label htmlFor="comments">Comments / Specific Requirements</label>
                      <textarea
                        id="comments"
                        name="comments"
                        rows={4}
                        placeholder="Tell us about your requirements..."
                      ></textarea>
                    </div>
                  </div>
                  <div className="form-consent">
                    <label className="checkbox-label">
                      <input type="checkbox" required />
                      <span>By clicking send, you agree to our <a href="/terms">Terms & Conditions</a> and <a href="/privacy">Privacy Policy</a>.</span>
                    </label>
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="submit-btn">
                    <span>Send Message</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </Button>
                </form>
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

      {/* Experience Centre & Contact Details Cards - Match Home Page Grid */}
      <section className="contact-cards">
        <Container>
          <SectionHeader
            badge="Experience & Contact"
            title="Visit Us or Reach Out"
            subtitle="Experience the township firsthand or connect through multiple channels"
          />
          <div className="cards-grid">
            {/* Experience Centre Card */}
            <div className="experience-card">
              <div className="experience-header">
                <span className="experience-badge">Experience Centre</span>
                <h2>Why Visit Us in Person</h2>
                <p>A site visit gives you a firsthand feel of the expansive 200+ acre township environment, road widths, and ready infrastructure.</p>
              </div>
              <div className="experience-benefits">
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h4>Live Inventory Tours</h4>
                    <p>See live inventory and choose prime corner & avenue-facing residential plots, villas & commercial shops.</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h4>Completed Infrastructure</h4>
                    <p>Walk through developed amenities: verdant parks, on-site temple, community centre, wide roads & underground utilities.</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h4>Personalized Advisory</h4>
                    <p>Meet our on-ground property specialists for custom plot dimension matching and tailored family requirements.</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h4>Transparent Paperwork</h4>
                    <p>Review verified HRDA & RERA certifications, registry details, and flexible payment plan options face-to-face.</p>
                  </div>
                </div>
              </div>
              <div className="experience-cta">
                <h3>Ready to Explore?</h3>
                <p>Complimentary guided tour with our township experts.</p>
                <Button variant="primary" size="lg" className="visit-btn">
                  <span>Schedule a Free Site Visit</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </Button>
              </div>
            </div>

            {/* Contact Details Card */}
            <div className="contact-details-card">
              <div className="contact-header">
                <span className="contact-badge">We're Here to Help</span>
                <h2>Contact Us</h2>
              </div>
              <div className="contact-channels">
                <div className="channel-item whatsapp">
                  <div className="channel-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.432-.074-.149-.272-.198-.57-.198z"/>
                    </svg>
                  </div>
                  <div className="channel-content">
                    <h4>WhatsApp Us At</h4>
                    <a href="https://wa.me/9193248166" target="_blank" rel="noopener noreferrer">+91 93248 16666</a>
                    <p>Quick instant support for pricing, brochure & maps</p>
                  </div>
                </div>
                <div className="channel-item email">
                  <div className="channel-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div className="channel-content">
                    <h4>Email Us</h4>
                    <a href="mailto:adiyogicityharidwar@gmail.com">adiyogicityharidwar@gmail.com</a>
                    <p>Send us inquiries, proposal requests, and documentation questions</p>
                  </div>
                </div>
                <div className="channel-item phone">
                  <div className="channel-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </div>
                  <div className="channel-content">
                    <h4>Call Us</h4>
                    <a href="tel:+9193248166">+91 93248 16666</a>
                    <p>Helpline for site visits and general inquiries</p>
                  </div>
                </div>
              </div>

              {/* Registered Office */}
              <div className="office-details">
                <h3>Registered Office</h3>
                <address>
                  <p>Adiyogi City Haridwar</p>
                  <p>Near Patanjali Yogpeeth Phase 2,</p>
                  <p>Aroma Ayurvedic Medical College,</p>
                  <p>NH-334, Delhi–Haridwar Highway,</p>
                  <p>Haridwar, Uttarakhand – 249405, India.</p>
                  <p className="gst-note">GST Registered Business Address</p>
                </address>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Location & Directions - Match Home Page Style */}
      <section className="location-directions">
        <Container>
          <SectionHeader
            badge="Location & Directions"
            title="Find Us Easily"
            subtitle="Minutes away from Haridwar's prime spiritual and leisure destinations"
          />
          <div className="location-grid">
            <div className="landmarks-section">
              <h3>Nearby Landmarks</h3>
              <div className="landmarks-grid">
                <div className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                  </div>
                  <div className="landmark-info">
                    <span className="landmark-name">Patanjali Yogpeeth</span>
                    <span className="landmark-distance">1 km</span>
                  </div>
                </div>
                <div className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                  </div>
                  <div className="landmark-info">
                    <span className="landmark-name">Patanjali University</span>
                    <span className="landmark-distance">1 km</span>
                  </div>
                </div>
                <div className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                      <path d="M12 6v12M6 12h12"/>
                      <path d="M17 7a5 5 0 010 10M7 17a5 5 0 0110 0"/>
                    </svg>
                  </div>
                  <div className="landmark-info">
                    <span className="landmark-name">Crystal Water Park</span>
                    <span className="landmark-distance">1.5 km</span>
                  </div>
                </div>
                <div className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                      <path d="M12 6v12M6 12h12"/>
                    </svg>
                  </div>
                  <div className="landmark-info">
                    <span className="landmark-name">Holy Ganga Ghat</span>
                    <span className="landmark-distance">5 minutes</span>
                  </div>
                </div>
                <div className="landmark-item">
                  <div className="landmark-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                      <line x1="12" y1="22.08" x2="12" y2="12"/>
                    </svg>
                  </div>
                  <div className="landmark-info">
                    <span className="landmark-name">NH-58/344 Access</span>
                    <span className="landmark-distance">900 m (3 entry points)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-section">
              <div className="map-card">
                <div className="map-placeholder">
                  <div className="map-content">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="map-icon">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <h4>Interactive Map</h4>
                    <p>Open in Google Maps for directions</p>
                    <Button variant="outline" className="map-btn">Open in Maps</Button>
                  </div>
                </div>
              </div>

              <div className="office-hours">
                <h3>Office Hours</h3>
                <div className="hours-grid">
                  <div className="hours-item">
                    <span className="hours-label">Monday - Sunday</span>
                    <span className="hours-time">9:00 AM – 7:00 PM</span>
                  </div>
                </div>
                <p className="hours-note">Site office open 7 days a week for in-person tours and documentation advisory.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Section - Match Home Page Style */}
      <section className="contact-faq">
        <Container>
          <SectionHeader
            badge="Help & Support"
            title="Frequently Asked Questions"
            subtitle="Common questions answered about planning your visit and getting in touch"
          />
          <div className="faq-grid">
            <details className="faq-item">
              <summary>
                <span>How do I schedule a site visit?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Call us directly at +91 93248166, fill out the enquiry form above, or email adiyogicityharidwar@gmail.com and our team will arrange a convenient time for you.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>What are your office/site visit hours?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Our office is open Monday to Sunday, 9:00 AM to 7:00 PM. Site visits can be scheduled during these hours.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>Where exactly is Hari Ashray Nagar located?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Located on NH-58, Haridwar, Uttarakhand, right behind Patanjali Yogpeeth. Nearby landmarks: Patanjali Yogpeeth (1 km), Patanjali University (1 km), Crystal Water Park (1.5 km), Holy Ganga Ghat (5 minutes).</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>Can I contact you on WhatsApp?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Yes! WhatsApp us at +91 93248 16666 for quick instant support on pricing, brochure requests, and maps.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>Do I need to pay anything to schedule a site visit?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>No, site visits are completely free and complimentary with our township experts.</p>
            </details>
            <details className="faq-item">
              <summary>
                <span>What should I bring or ask about during my visit?</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>
              <p>Bring a valid ID proof. You can ask about plot dimensions, pricing, payment plans, HRDA/RERA certifications, registry process, and available inventory.</p>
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

      {/* Footer CTA - Match Home Page Style */}
      <section className="contact-footer-cta">
        <Container>
          <div className="cta-content">
            <h2>HRDA & RERA APPROVED</h2>
            <p>Hari Ashray Nagar is a premier 200+ acre government-approved residential and commercial township located on NH-58, Haridwar, near Acharyakulam and Patanjali Yogpeeth.</p>
            <div className="cta-contact">
              <span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '6px'}}>
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
                +91 93248 16666
              </span>
              <span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '6px'}}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                adiyogicityharidwar@gmail.com
              </span>
              <span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign: 'middle', marginRight: '6px'}}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.432-.074-.149-.272-.198-.57-.198z"/>
                </svg>
                WhatsApp: +91 93248 16666
              </span>
            </div>
            <div className="cta-address">
              <p>Adiyogi City Haridwar</p>
              <p>Near Patanjali Yogpeeth Phase 2,</p>
              <p>Aroma Ayurvedic Medical College,</p>
              <p>NH-334, Delhi–Haridwar Highway,</p>
              <p>Haridwar, Uttarakhand – 249405, India.</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Contact;