import React from 'react';

export default function Footer() {
  
  const links = [
    ['FAQ', 'Investor Relations', 'Privacy', 'Speed Test'],
    ['Help Centre', 'Jobs', 'Cookie Preferences', 'Legal Notices'],
    ['Account', 'Ways to Watch', 'Corporate Information', 'Only on Netflix'],
    ['Media Centre', 'Terms of Use', 'Contact Us']
  ];

  return (
    <footer className="w-full bg-black border-t-8 border-[#222] py-12 text-gray-400 text-sm">
      <div className="max-w-[1100px] w-[90%] mx-auto flex flex-col gap-6">
        <p className="hover:underline">
          <a href="tel:000-800-919-1743">Questions? Call 000-800-919-1743</a>
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {links.map((col, idx) => (
            <div key={idx} className="flex flex-col gap-3">
              {col.map((link) => (
                <a key={link} href="#" className="hover:underline text-xs text-gray-400">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-500 mt-4">Netflix India</p>
      </div>
    </footer>
  );
}
