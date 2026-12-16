import './CtaSection.css';
import { Button } from '../../shared/components/Button';
import { Container } from '../../shared/components/Container';

export function CtaSection() {
  return (
    <section className="cta-section">
      <Container>
        <div className="cta-content">
          <h2 className="cta-title">Ready to Find Your Perfect Property?</h2>
          <p className="cta-subtitle">
            Join thousands of happy customers who found their dream home with Everest Parland.
            Let our experts guide you to the right investment.
          </p>
          <div className="cta-actions">
            <Button variant="primary" size="lg" href="#contact">Get Free Consultation</Button>
            <Button variant="outline" size="lg" href="#price-list">Browse Price List</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CtaSection;