import './Hero.css';
import { Container } from '../../shared/components/Container';
import { useState, useEffect, useRef } from 'react';

const propertyCards = [
  {
    id: 1,
    badge: "Featured Property",
    title: "Luxury Villa in Green Valley",
    location: "Green Valley, Sector 45",
    beds: 4,
    baths: 3,
    area: "3,200 sq ft",
    price: "₹2.45 Cr",
    unit: "/ Onwards",
    gradient: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)"
  },
  {
    id: 2,
    badge: "Premium Listing",
    title: "Modern Penthouse Skyline",
    location: "Skyline Towers, Sector 28",
    beds: 4,
    baths: 3,
    area: "2,800 sq ft",
    price: "₹3.20 Cr",
    unit: "/ Onwards",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  },
  {
    id: 3,
    badge: "Exclusive Deal",
    title: "Waterfront Apartment",
    location: "Marina Bay, Sector 12",
    beds: 3,
    baths: 2,
    area: "2,100 sq ft",
    price: "₹1.85 Cr",
    unit: "/ Onwards",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
  },
  {
    id: 4,
    badge: "Hot Property",
    title: "Golf Course Residence",
    location: "Golf Links, Sector 55",
    beds: 5,
    baths: 4,
    area: "4,500 sq ft",
    price: "₹5.50 Cr",
    unit: "/ Onwards",
    gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
  }
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const intervalRef = useRef(null);
  const trackRef = useRef(null);

  // Auto-slide every 4 seconds when not hovered
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!isHovered && !isDragging) {
        setCurrentIndex((prev) => (prev + 1) % propertyCards.length);
      }
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, [isHovered, isDragging]);

  const nextCard = () => setCurrentIndex((prev) => (prev + 1) % propertyCards.length);
  const prevCard = () => setCurrentIndex((prev) => (prev - 1 + propertyCards.length) % propertyCards.length);
  const goToCard = (index) => setCurrentIndex(index);

  // Touch handlers for swipe
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setDragStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = dragStart - currentX;
    // Optional: visual feedback during drag
  };

  const handleTouchEnd = (e) => {
    if (!isDragging) return;
    const endX = e.changedTouches[0].clientX;
    const diff = dragStart - endX;
    const threshold = 50; // minimum swipe distance

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextCard(); // swipe left -> next
      } else {
        prevCard(); // swipe right -> prev
      }
    }
    setIsDragging(false);
    setDragStart(0);
  };

  // Mouse drag handlers (for desktop)
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart(e.clientX);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    // Optional: visual feedback during drag
  };

  const handleMouseUp = (e) => {
    if (!isDragging) return;
    const endX = e.clientX;
    const diff = dragStart - endX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextCard();
      } else {
        prevCard();
      }
    }
    setIsDragging(false);
    setDragStart(0);
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      setDragStart(0);
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true"></div>
      <Container className="hero-content">
        <div className="hero-text">
          <span className="hero-badge">Premium Real Estate</span>
          <h1 className="hero-title">
            Find Your Dream <span className="highlight">Home</span> Today
          </h1>
          <p className="hero-subtitle">
            Discover luxury properties, modern apartments, and commercial spaces
            in prime locations. Your perfect property is just a click away.
          </p>
          <div className="hero-benefits">
            <span className="benefits-label">Benefits</span>
            <ul className="benefits-list">
              <li>Verified listings with genuine photos</li>
              <li>Expert guidance at every step</li>
              <li>Transparent pricing, no hidden fees</li>
              <li>Fast &amp; secure documentation</li>
              <li>Post-purchase support included</li>
            </ul>
          </div>
        </div>
        <div className="hero-image" aria-hidden="true"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={`cards-slider ${isDragging ? 'dragging' : ''}`}
            ref={trackRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          >
            <div className="cards-track" style={{ transform: `translateX(-${currentIndex * 25}%)` }}>
              {propertyCards.map((card) => (
                <div key={card.id} className="hero-card" style={{ '--card-gradient': card.gradient }}>
                  <div className="card-badge">{card.badge}</div>
                  <div className="card-image">
                    <div className="placeholder-image" style={{ background: card.gradient }}>
                      <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ opacity: 0.3 }}>
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                        <polyline points="9 22 9 12 15 12 15 22"/>
                      </svg>
                    </div>
                  </div>
                  <div className="card-info">
                    <h3>{card.title}</h3>
                    <p className="location">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '4px'}}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      {card.location}
                    </p>
                    <div className="card-details">
                      <span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '4px'}}>
                          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                          <polyline points="9 22 9 12 15 12 15 22"/>
                        </svg>
                        {card.beds} BHK
                      </span>
                      <span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '4px'}}>
                          <path d="M4 4v16"/>
                          <path d="M6 8H4a2 2 0 01-2-2V6a2 2 0 012-2h2"/>
                          <path d="M18 16H16a2 2 0 01-2-2v-2a2 2 0 012-2h2"/>
                        </svg>
                        {card.baths} Bath
                      </span>
                      <span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '4px'}}>
                          <rect x="3" y="3" width="18" height="18" rx="2"/>
                          <path d="M12 3v18M3 12h18"/>
                        </svg>
                        {card.area}
                      </span>
                    </div>
                    <div className="card-price">
                      <span className="price">{card.price}</span>
                      <span className="per-unit">{card.unit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="slider-nav">
            <button className="slider-btn prev" onClick={prevCard} aria-label="Previous property">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <button className="slider-btn next" onClick={nextCard} aria-label="Next property">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="slider-dots">
            {propertyCards.map((_, index) => (
              <button
                key={index}
                className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToCard(index)}
                aria-label={`Go to property ${index + 1}`}
              />
            ))}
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
  );
}

export default Hero;