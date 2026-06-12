import React from 'react';

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full h-[90px] px-[5%] flex justify-between items-center z-10 bg-transparent">
      <div>
        
        <span className="text-[#e50914] text-3xl sm:text-4xl font-extrabold tracking-tighter">
          NETFLIX
        </span>
      </div>
      <div>
        <button className="bg-[#e50914] hover:bg-[#c11119] text-white px-4 py-1.5 rounded text-sm font-semibold cursor-pointer transition-colors">
          Sign In
        </button>
      </div>
    </nav>
  );
}
