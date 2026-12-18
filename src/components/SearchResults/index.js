import React from 'react';
import Song from '../Song';
import './styles.css';

const SearchResults = ({ songs, onAddSong }) => {
  return (
    <section className="search-results">
      <h2>Resultados de búsqueda</h2>
      <div className="songs-list">
        {songs.map((song) => (
          <Song
            key={song.id}
            title={song.title}
            artist={song.artist}
            album={song.album}
            duration={song.duration}
            onAddToLibrary={() => onAddSong(song)}
          />
        ))}
      </div>
    </section>
  );
};

export default SearchResults;