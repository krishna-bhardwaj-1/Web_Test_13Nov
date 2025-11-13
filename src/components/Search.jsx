import React from 'react';

function Search({ searchTerm, onSearchChange }) {
  return (
    <div className="flex mt-8 px-8 w-full">
      <input type="text" placeholder="Search memes..." value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} className="w-full max-w px-4 py-3 border-2 border-gray-300 "/>
    </div>
  );
}

export default Search;