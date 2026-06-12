import React, { useState } from 'react';

export default function Hero() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSuccess(true);
      setEmail('');
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <header className="relative w-full h-[550px] sm:h-[650px] flex flex-col justify-center items-center text-center px-4 overflow-hidden border-b-8 border-[#222]">
     
      <img 
        src="https://assets.nflxext.com/ffe/siteui/vlv3/8027eb3f-343a-499d-9892-e683c12e3cb1/web/IN-en-20260608-TRIFECTA-perspective_d70af879-e407-4aee-8615-4c82210065d5_medium.jpg" 
        alt="Netflix Background" 
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      
  
      <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black via-black/40 to-black" />

     
      <div className="relative max-w-[750px] w-full flex flex-col items-center">
        <h1 className="text-3xl sm:text-5xl font-black mb-4 leading-tight">
          Unlimited movies, shows, and more
        </h1>
        <p className="text-lg sm:text-xl font-medium mb-6">
          Starts at ₹149. Cancel at any time.
        </p>
        <p className="text-sm sm:text-lg mb-4 text-gray-300">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        
      
        <form className="flex flex-col sm:flex-row gap-2 w-full max-w-[550px]" onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-black/60 border border-gray-600 rounded px-4 py-3 text-white flex-grow focus:outline-none focus:border-white text-base"
            required
          />
          <button type="submit" className="bg-[#e50914] hover:bg-[#c11119] text-white font-bold px-6 py-3 rounded text-lg transition-colors whitespace-nowrap">
            Get Started
          </button>
        </form>

        {success && (
          <p className="text-green-500 font-medium mt-3 text-sm animate-pulse">
            Welcome! Email registered successfully.
          </p>
        )}
      </div>
    </header>
  );
}
