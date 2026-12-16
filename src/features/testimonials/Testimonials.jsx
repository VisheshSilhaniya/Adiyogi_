import './Testimonials.css';
import { SectionHeader } from '../../shared/components/SectionHeader';
import { Container } from '../../shared/components/Container';

const testimonials = [
  {
    name: "Rajesh & Priya Sharma",
    role: "Homeowners, Sector 21",
    content: "Everest Parland made our dream home search effortless. Their team understood our needs perfectly and found us a beautiful 3BHK within our budget. The entire process was transparent and smooth.",
    rating: 5,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    )
  },
  {
    name: "Amit Kumar",
    role: "Investor, Commercial Properties",
    content: "Best real estate partner for commercial investments. Their market analysis saved me from a bad deal and helped me secure a prime office space with excellent ROI. Highly recommended!",
    rating: 5,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="8" r="4"/>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      </svg>
    )
  },
  {
    name: "Sneha Reddy",
    role: "First-time Buyer, Sector 45",
    content: "As a first-time buyer, I was nervous about the process. The team guided me through every step - from property visits to loan approval and registration. Truly professional and caring service.",
    rating: 5,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="8" r="4"/>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      </svg>
    )
  }
];

export function Testimonials() {
  return (
    <section className="testimonials">
      <Container>
        <SectionHeader
          badge="Testimonials"
          title="What Our Clients Say"
          subtitle="Real stories from satisfied homeowners and investors"
        />
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  </span>
                ))}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.icon}</div>
                <div className="author-info">
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;