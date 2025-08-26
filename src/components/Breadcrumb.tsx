import React from 'react';
import { Link } from 'react-router-dom';
import 'tailwindcss/tailwind.css';

interface BreadcrumbProps {
  items: { name: string; path: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex space-x-4">
        {items.map((item, index) => (
          <li key={index}>
            <div className="flex items-center">
              {index > 0 && <span className="mx-2">/</span>}
              <Link to={item.path} className="text-blue-600">
                {item.name}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
