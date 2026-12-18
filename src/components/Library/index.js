import React from 'react';
import Song from '../Song';
import './styles.css';

const Library = ({ songs }) => {
  return (
    <section className="library">
      <h2>Mi Biblioteca ({songs.length})</h2>

      {songs.length === 0 ? (
        <p className="empty-message">
          Aún no has agregado canciones. Da clic en "Agregar a mi biblioteca" en cualquier resultado.
        </p>
      ) : (
        <div className="songs-list">
          {songs.map((song) => (
            <Song
              key={song.id}
              title={song.title}
              artist={song.artist}
              album={song.album}
              duration={song.duration}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Library;