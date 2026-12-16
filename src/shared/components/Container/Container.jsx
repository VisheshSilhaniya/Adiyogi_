import './Container.css';

export function Container({ children, className = '', fluid = false, ...props }) {
  const classNames = ['container', fluid && 'container-fluid', className].filter(Boolean).join(' ');

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
}

export default Container;