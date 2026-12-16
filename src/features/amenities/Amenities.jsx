import './Amenities.css';
import { SectionHeader } from '../../shared/components/SectionHeader';
import { Container } from '../../shared/components/Container';

const poolIcon = (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
    <path d="M12 6v12M6 12h12"/>
    <path d="M17 7a5 5 0 010 10M7 17a5 5 0 0110 0"/>
  </svg>
);

const fitnessIcon = (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
    <path d="M2 17l10 5 10-5"/>
    <path d="M2 12l10 5 10-5"/>
  </svg>
);

const clubIcon = (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const playIcon = (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
    <path d="M10 8a2 2 0 11-4 0 2 2 0 014 0z"/>
    <path d="M14 14a4 4 0 11-8 0 4 4 0 018 0z"/>
    <path d="M18 10a2 2 0 11-4 0 2 2 0 014 0z"/>
  </svg>
);

const gardenIcon = (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const securityIcon = (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0110 0v4"/>
  </svg>
);

const amenities = [
  {
    id: 1,
    title: "Swimming Pool",
    icon: poolIcon,
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Fitness Center",
    icon: fitnessIcon,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Club House",
    icon: clubIcon,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Children's Play Area",
    icon: playIcon,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Landscaped Gardens",
    icon: gardenIcon,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    title: "24/7 Security",
    icon: securityIcon,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop"
  }
];

export function Amenities() {
  return (
    <section id="amenities" className="amenities">
      <Container>
        <SectionHeader
          badge="World Class Amenities"
          title="Premium Amenities for Modern Living"
          subtitle="Experience luxury lifestyle with our state-of-the-art facilities"
        />
        <div className="amenities-grid">
          {amenities.map((amenity) => (
            <article key={amenity.id} className="amenity-card">
              <div className="amenity-image">
                <img
                  src={amenity.image}
                  alt={amenity.title}
                  loading="lazy"
                />
                <span className="amenity-icon" aria-hidden="true">{amenity.icon}</span>
              </div>
              <div className="amenity-content">
                <h3 className="amenity-title">{amenity.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Amenities;