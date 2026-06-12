import React, { useState } from 'react';

const FAQS = [
  {
    q: 'What is Netflix?',
    a: 'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.\n\nYou can watch as much as you want, whenever you want without a single commercial – all for one low monthly price. There\'s always something new to discover and new TV shows and movies are added every week!'
  },
  {
    q: 'How much does Netflix cost?',
    a: 'Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.'
  },
  {
    q: 'Where can I watch?',
    a: 'Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.\n\nYou can also download your favourite shows with the iOS or Android app. Use downloads to watch while you\'re on the go and without an internet connection. Take Netflix with you anywhere.'
  },
  {
    q: 'How do I cancel?',
    a: 'Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.'
  },
  {
    q: 'What can I watch on Netflix?',
    a: 'Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.'
  },
  {
    q: 'Is Netflix good for kids?',
    a: 'The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.\n\nKids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don\'t want kids to see.'
  }
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null); // Close if already open
    } else {
      setActiveIndex(index); // Open clicked index
    }
  };

  return (
    <section className="flex flex-col gap-6 my-8 max-w-[800px] w-full mx-auto">
      <h2 className="text-xl sm:text-2xl font-bold">Frequently Asked Questions</h2>
      
      {/* Simple Accordion list powered by useState */}
      <div className="flex flex-col gap-2">
        {FAQS.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div key={idx} className="bg-[#2d2d2d] text-white rounded">
              <button 
                onClick={() => handleToggle(idx)}
                className="w-full p-5 text-base sm:text-lg font-medium flex justify-between items-center cursor-pointer hover:bg-[#414141] text-left outline-none"
              >
                <span>{faq.q}</span>
                {/* Plus sign transforms to cross when open */}
                <span className={`text-2xl font-light shrink-0 ml-3 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
              {isOpen && (
                <div className="p-5 border-t border-black text-sm sm:text-base text-gray-300 leading-relaxed flex flex-col gap-4">
                  {faq.a.split('\n\n').map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

   
      <div className="mt-8 text-center flex flex-col items-center">
        <p className="text-sm sm:text-base mb-4 text-gray-300">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <form className="flex flex-col sm:flex-row gap-2 w-full max-w-[550px]" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Email address" 
            className="bg-black/60 border border-gray-600 rounded px-4 py-3 text-white flex-grow focus:outline-none focus:border-white text-base"
            required
          />
          <button className="bg-[#e50914] hover:bg-[#c11119] text-white font-bold px-6 py-3 rounded text-lg transition-colors whitespace-nowrap">
            Get Started
          </button>
        </form>
      </div>
    </section>
  );
}
