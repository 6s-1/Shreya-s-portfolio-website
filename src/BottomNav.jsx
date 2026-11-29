import React from 'react';

const NAV_ITEMS = [
  { key: 'home', label: 'Home' },
  { key: 'education', label: 'Education' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'research', label: 'Research' },
  { key: 'featured', label: 'Featured' },
  { key: 'contact', label: 'Contact' },
];

export default function BottomNav({ onSelect, activePage }) {
  return (
    <div style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 70 }}>
      <div className="flex items-center gap-1 text-sm bg-white/5 backdrop-blur rounded-full px-3 py-2 shadow-xl">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            onClick={() => onSelect(item.key)}
            className={`px-2.5 transition-colors ${
              activePage === item.key ? 'text-cyan-300' : 'text-white/80 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
