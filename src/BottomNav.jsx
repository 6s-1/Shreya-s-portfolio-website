import React from 'react';

export default function BottomNav({ onSelect, activePage }) {
  return (
    <div style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 70 }}>
      <div className="flex items-center gap-1 text-sm bg-white/5 backdrop-blur rounded-full px-3 py-2 shadow-xl">
        <button onClick={() => onSelect('home')} className={`px-2.5 transition-colors ${activePage === 'home' ? 'text-cyan-300' : 'text-white/80 hover:text-white'}`}>Home</button>
        <button onClick={() => onSelect('projects')} className={`px-2.5 transition-colors ${activePage === 'projects' ? 'text-cyan-300' : 'text-white/80 hover:text-white'}`}>Projects</button>
        <button onClick={() => onSelect('experience')} className={`px-2.5 transition-colors ${activePage === 'experience' ? 'text-cyan-300' : 'text-white/80 hover:text-white'}`}>Experience</button>
        <button onClick={() => onSelect('education')} className={`px-2.5 transition-colors ${activePage === 'education' ? 'text-cyan-300' : 'text-white/80 hover:text-white'}`}>Education</button>
        <button onClick={() => onSelect('featured')} className={`px-2.5 transition-colors ${activePage === 'featured' ? 'text-cyan-300' : 'text-white/80 hover:text-white'}`}>Featured</button>
        <button onClick={() => onSelect('research')} className={`px-2.5 transition-colors ${activePage === 'research' ? 'text-cyan-300' : 'text-white/80 hover:text-white'}`}>Research</button>
        <button onClick={() => onSelect('contact')} className={`px-2.5 transition-colors ${activePage === 'contact' ? 'text-cyan-300' : 'text-white/80 hover:text-white'}`}>Contact</button>
      </div>
    </div>
  );
}
