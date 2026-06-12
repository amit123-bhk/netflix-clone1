import React from 'react';

const TRENDING_MOVIES = [
  {
    id: 1,
    title: 'ER',
    image: '/poster_er.png'
  },
  {
    id: 2,
    title: 'MAA BEHEN',
    image: '/poster_maa_behen.png'
  },
  {
    id: 3,
    title: 'DHURANDHAR',
    image: '/poster_dhurandhar.png'
  },
  {
    id: 4,
    title: 'KARA',
    image: '/poster_kara.png'
  },
  {
    id: 5,
    title: 'TEACH YOU A LESSON',
    image: '/poster_teach.png'
  },
  {
    id: 6,
    title: 'THE ROMANTICS',
    image: '/poster_romantics.png'
  }
];

export default function TrendingNow() {
  return (
    <section className="flex flex-col gap-4 my-8">
      <h2 className="text-xl sm:text-2xl font-bold">Trending Now</h2>
      
    
      <div className="flex gap-8 overflow-x-auto py-4 scrollbar-thin">
        {TRENDING_MOVIES.map((movie, index) => (
          <div key={movie.id} className="relative flex items-end shrink-0 w-[180px] h-[230px]">
           
            <div 
              className="text-[120px] font-black leading-none absolute -left-4 -bottom-4 z-10 select-none text-black"
              style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.6)' }}
            >
              {index + 1}
            </div>
            
            
            <div className="relative z-20 w-[120px] h-[180px] ml-auto rounded-md overflow-hidden shadow-lg border border-gray-800">
              <img 
                src={movie.image} 
                alt={movie.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
