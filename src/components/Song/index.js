import React from 'react';
import './styles.css';

const Song = ({ title, artist, album, duration, onAddToLibrary }) => {
  return (
    <article className="song-card">
      <div className="song-info">
        <h3 className="song-title">{title}</h3>
        <p className="song-artist">{artist}</p>
        <p className="song-album">Álbum: {album}</p>
      </div>

      <div className="song-actions">
        <span className="song-duration">{duration}</span>
        {onAddToLibrary && (
          <button
            className="add-btn"
            onClick={onAddToLibrary}
          >
            Agregar a mi biblioteca
          </button>
        )}
      </div>
    </article>
  );
};

export default Song;