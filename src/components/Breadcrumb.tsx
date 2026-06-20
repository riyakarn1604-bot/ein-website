import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="text-sm text-brand-body mb-4" aria-label="breadcrumb">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center">
            {item.href ? (
              <Link to={item.href} className="hover:text-brand-primary transition-colors">{item.label}</Link>
            ) : (
              <span className="text-brand-navy font-medium">{item.label}</span>
            )}
            {idx < items.length - 1 && (
              <span className="mx-2 text-brand-body">/</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
