import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchResults from './components/SearchResults';
import Library from './components/Library';
import './App.css';

const App = () => {
  
  const [searchResults] = useState([
    {
      id: 1,
      title: 'Faded',
      artist: 'Alan Walker',
      album: 'Different World',
      duration: '3:32',
    },
    {
      id: 2,
      title: 'Flashing Lights',
      artist: 'Kanye West',
      album: 'Graduation',
      duration: '3:57',
    },
    {
      id: 3,
      title: 'Belanova',
      artist: 'Peso Pluma & Tito ',
      album: 'Exodo',
      duration: '2:44',
    },
  ]);

 
  const [library, setLibrary] = useState([]);

  
  useEffect(() => {
    console.log(`La biblioteca se actualizó. Total de canciones: ${library.length}`);
  }, [library]);

  
  const handleAddSong = (songToAdd) => {
    const alreadyExists = library.some((song) => song.id === songToAdd.id);

    if (!alreadyExists) {
      setLibrary([...library, songToAdd]);
    }
  };

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <SearchResults
          songs={searchResults}
          onAddSong={handleAddSong}
        />
        <Library songs={library} />
      </main>
    </div>
  );
};

export default App;