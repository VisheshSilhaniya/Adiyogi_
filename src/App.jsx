import './App.css';
import { Header } from './features/header';
import { Hero } from './features/hero';
import { Plan } from './features/plan';
import { Amenities } from './features/amenities/Amenities';
import { FeaturedProperties } from './features/properties';
import { Services } from './features/services';
import { Stats } from './features/stats';
import { Testimonials } from './features/testimonials';
import { CtaSection } from './features/cta';
import { Footer } from './features/footer';
import { About } from './pages/About/About';
import { Contact } from './pages/Contact/Contact';
import { Routes, Route } from 'react-router-dom';

function HomePage() {
  return (
    <main>
      <Hero />
      <Plan />
      <Amenities />
      <PriceList />
      <Services />
      <Stats />
      <Testimonials />
      <CtaSection />
    </main>
  );
}

function PriceList() {
  return (
    <section id="price-list" className="price-list">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Price List</span>
          <h2 className="section-title">Transparent Pricing</h2>
          <p className="section-subtitle">Competitive rates for premium township living</p>
        </div>
        <div className="price-cards">
          <div className="price-card">
            <h3>Residential Plots</h3>
            <div className="price">Starting ₹25 Lakhs*</div>
            <p>100 Gaj - 250 Gaj</p>
            <ul>
              <li>Prime location plots</li>
              <li>Wide road frontage</li>
              <li>Immediate registry</li>
              <li>Clear titles</li>
            </ul>
          </div>
          <div className="price-card featured">
            <h3>Independent Villas</h3>
            <div className="price">Starting ₹85 Lakhs*</div>
            <p>3 BHK - 4 BHK</p>
            <ul>
              <li>Premium finishes</li>
              <li>Private parking</li>
              <li>Garden space</li>
              <li>24x7 security</li>
            </ul>
          </div>
          <div className="price-card">
            <h3>Commercial Shops</h3>
            <div className="price">Starting ₹40 Lakhs*</div>
            <p>Ground & First Floor</p>
            <ul>
              <li>High footfall area</li>
              <li>Ready customer base</li>
              <li>Prime visibility</li>
              <li>Investment potential</li>
            </ul>
          </div>
        </div>
        <p className="price-note">*Prices are indicative and subject to change. Contact us for exact pricing and payment plans.</p>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;