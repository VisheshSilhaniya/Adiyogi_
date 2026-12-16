import './Plan.css';
import { SectionHeader } from '../../shared/components/SectionHeader';
import { Container } from '../../shared/components/Container';

export function Plan() {
  return (
    <section id="plan" className="plan">
      <Container>
        <SectionHeader
          badge="Investment Plans"
          title="Choose Your Perfect Plan"
          subtitle="Flexible pricing for every stage of your real estate journey"
        />
        <div className="plan-image-wrapper">
          <img
            src="/plan-placeholder.svg"
            alt="Investment Plans Overview"
            className="plan-image"
          />
        </div>
      </Container>
    </section>
  );
}

export default Plan;