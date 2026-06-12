import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrendingNow from './components/TrendingNow';
import MoreReasons from './components/MoreReasons';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-black text-white font-sans">
      <Navbar />
      <Hero />
      <main className="max-w-[1100px] w-[90%] mx-auto flex flex-col gap-16 pb-16">
        <TrendingNow />
        <MoreReasons />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
