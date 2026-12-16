import './SectionHeader.css';
import { Button } from '../Button';

export function SectionHeader({
  badge,
  title,
  subtitle,
  action,
  className = '',
  ...props
}) {
  return (
    <div className={`section-header ${className}`} {...props}>
      <div className="section-header-content">
        {badge && <span className="section-badge">{badge}</span>}
        {title && <h2 className="section-title">{title}</h2>}
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {action && (
        <div className="section-header-action">
          {action}
        </div>
      )}
    </div>
  );
}

export default SectionHeader;