import React, { useState, useEffect } from 'react';
import MemeCard from './MemeCard';

function Body({ searchTerm }) {
  const [memes, setMemes] = useState([]);

  useEffect(() => {
    fetchMemes();
  }, []);

  const fetchMemes = async () => {
    const response = await fetch('https://api.imgflip.com/get_memes');
    const data = await response.json();
    setMemes(data.data.memes);
  };

  const filteredMemes = memes.filter((meme) =>
    meme.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="px-8 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredMemes.map((meme) => (
          <MemeCard key={meme.id} imgUrl={meme.url} name={meme.name} />
        ))}
      </div>
    </div>
  );
}

export default Body;