import React from 'react';
import { Link } from 'react-router-dom';
import 'tailwindcss/tailwind.css';

interface MenuItem {
  name: string;
  path: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav aria-label="Main menu">
      <ul className="flex space-x-4">
        {items.map((item, index) => (
          <li key={index}>
            <Link to={item.path} className="text-blue-600">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
