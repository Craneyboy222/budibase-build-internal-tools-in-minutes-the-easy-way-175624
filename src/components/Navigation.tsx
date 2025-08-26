import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="flex space-x-4">
      <NavLink to="/dashboard" className="text-gray-700 hover:text-blue-500">
        Dashboard
      </NavLink>
      <NavLink to="/applications" className="text-gray-700 hover:text-blue-500">
        Applications
      </NavLink>
      <NavLink to="/users" className="text-gray-700 hover:text-blue-500">
        Users
      </NavLink>
    </nav>
  );
};

export default Navigation;
