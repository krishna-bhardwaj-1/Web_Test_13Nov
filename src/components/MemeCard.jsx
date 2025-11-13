import React from 'react';

function MemeCard({ imgUrl, name }) {
  return (
    <div className='w-full border-2 border-gray-300 hover:shadow-[0_2px_6px_rgba(0,0,0,0.15)] hover:-translate-Z-4 transition-all duration-200 rounded-md'>
      <img src={imgUrl} alt={name} className="w-full object-cover"/>
      <div className="pl-0 pr-4 pt-4 pb-4">
        <p className="text-left font-bold text-gray-800 mt-2">{name}</p>
      </div>
    </div>
  );
}

export default MemeCard;
