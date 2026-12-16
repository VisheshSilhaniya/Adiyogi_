import './Badge.css';

export function Badge({ children, variant = 'default', className = '', ...props }) {
  const classNames = ['badge', `badge-${variant}`, className].filter(Boolean).join(' ');

  return (
    <span className={classNames} {...props}>
      {children}
    </span>
  );
}

export default Badge;