import './FeaturedProperties.css';
import { PropertyCard } from './components/PropertyCard';
import { SectionHeader } from '../../shared/components/SectionHeader';
import { Container } from '../../shared/components/Container';

const buildingIcon = (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const villaIcon = (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
    <path d="M2 9l9-7 9 7"/>
  </svg>
);

const commercialIcon = (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M9 3v18M15 3v18"/>
    <path d="M3 9h18M3 15h18"/>
  </svg>
);

const studioIcon = (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const plotIcon = (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M12 3v18M3 12h18"/>
    <path d="M3 3l18 18M21 3l-18 18"/>
  </svg>
);

const properties = [
  {
    id: 1,
    title: "Modern Apartment",
    location: "Downtown Heights, Sector 12",
    price: "₹85 Lakhs",
    type: "Sale",
    beds: 3,
    baths: 2,
    area: "1,850 sq ft",
    image: buildingIcon,
    featured: true
  },
  {
    id: 2,
    title: "Luxury Penthouse",
    location: "Skyline Towers, Sector 28",
    price: "₹3.2 Cr",
    type: "Sale",
    beds: 4,
    baths: 3,
    area: "2,800 sq ft",
    image: buildingIcon,
    featured: false
  },
  {
    id: 3,
    title: "Spacious Villa",
    location: "Green Meadows, Sector 45",
    price: "₹45,000/mo",
    type: "Rent",
    beds: 4,
    baths: 3,
    area: "3,200 sq ft",
    image: villaIcon,
    featured: false
  },
  {
    id: 4,
    title: "Commercial Office",
    location: "Business Park, Sector 62",
    price: "₹1.2 Cr",
    type: "Sale",
    beds: 0,
    baths: 2,
    area: "2,100 sq ft",
    image: commercialIcon,
    featured: false
  },
  {
    id: 5,
    title: "Cozy Studio",
    location: "Metro Station, Sector 18",
    price: "₹25,000/mo",
    type: "Rent",
    beds: 1,
    baths: 1,
    area: "650 sq ft",
    image: studioIcon,
    featured: false
  },
  {
    id: 6,
    title: "Corner Plot",
    location: "Palm Residency, Sector 33",
    price: "₹65 Lakhs",
    type: "Sale",
    beds: 0,
    baths: 0,
    area: "2,400 sq ft",
    image: plotIcon,
    featured: false
  }
];

export function FeaturedProperties() {
  return (
    <section id="price-list" className="price-list">
      <Container>
        <SectionHeader
          badge="Price List"
          title="Explore Our Price List"
          subtitle="Transparent pricing for all property types"
        />
        <div className="price-list-grid">
          {properties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedProperties;