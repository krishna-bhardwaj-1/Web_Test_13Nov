import React, { useState } from 'react';
import Header from './components/Header';
import Search from './components/Search';
import Body from './components/Body';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Search searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <Body searchTerm={searchTerm} />
    </div>
  );
}

export default App;