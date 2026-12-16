import './Header.css';
import { Button } from '../../shared/components/Button';
import { Container } from '../../shared/components/Container';
import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="header">
      <Container className="header-content">
        <div className="logo">
          <span className="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </span>
          <span className="logo-text">Addi<span>Yogi</span></span>
        </div>
        <nav className="nav" aria-label="Main navigation">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><a href="#plan">Plan</a></li>
            <li><a href="#amenities">Amenities</a></li>
            <li><a href="#price-list">Price List</a></li>
            <li><a href="#services">Services</a></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="header-actions">
          <Link to="/contact">
            <Button variant="primary" className="btn-sm">Get Started</Button>
          </Link>
          <Button variant="outline" className="btn-sm" id="custom-number-btn">0</Button>
        </div>
        <button className="mobile-menu-btn" aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </Container>
    </header>
  );
}

export default Header;