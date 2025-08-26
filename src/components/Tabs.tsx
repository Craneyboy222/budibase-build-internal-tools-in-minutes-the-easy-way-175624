import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

interface TabProps {
  label: string;
  children: React.ReactNode;
}

interface TabsProps {
  tabs: TabProps[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  return (
    <div>
      <div className="border-b">
        <nav className="flex space-x-4" aria-label="Tabs">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`py-4 px-1 ${activeTabIndex === index ? 'border-b-2 border-blue-500' : ''}`}
              onClick={() => setActiveTabIndex(index)}
              aria-selected={activeTabIndex === index}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">
        {tabs[activeTabIndex].children}
      </div>
    </div>
  );
};

export default Tabs;
