import './PropertyCard.css';
import { Badge } from '../../../../shared/components/Badge';
import { Button } from '../../../../shared/components/Button';

export function PropertyCard({ property }) {
  return (
    <article className={`property-card ${property.featured ? 'featured' : ''}`}>
      <div className="card-image-wrapper">
        <div className="card-image-placeholder" aria-hidden="true">
          <span className="card-icon">{property.image}</span>
        </div>
        <div className="card-badges">
          <Badge variant={property.type.toLowerCase()}>{property.type}</Badge>
          {property.featured && <Badge variant="featured">Featured</Badge>}
        </div>
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{property.title}</h3>
          <p className="card-location">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{verticalAlign: 'middle', marginRight: '4px'}}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {property.location}
          </p>
        </div>
        <div className="card-features">
          {property.beds > 0 && (
            <span className="feature">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              {property.beds} Bed
            </span>
          )}
          {property.baths > 0 && (
            <span className="feature">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4v16"/>
                <path d="M6 8H4a2 2 0 01-2-2V6a2 2 0 012-2h2"/>
                <path d="M18 16H16a2 2 0 01-2-2v-2a2 2 0 012-2h2"/>
              </svg>
              {property.baths} Bath
            </span>
          )}
          <span className="feature">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <path d="M12 3v18M3 12h18"/>
            </svg>
            {property.area}
          </span>
        </div>
        <div className="card-footer">
          <span className="card-price">{property.price}</span>
          <Button variant="primary" size="sm" href={`#property/${property.id}`}>
            View Details
          </Button>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;