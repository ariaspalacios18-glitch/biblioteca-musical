import React, { Component } from 'react';

class Song extends Component {
  render() {
    
    const { title, artist, album, duration } = this.props;

    return (
      <article className="song-card">
        <div className="song-info">
          <h2 className="song-title">{title}</h2>
          <p className="song-artist">{artist}</p>
          <p className="song-album">Álbum: {album}</p>
        </div>
        <span className="song-duration">{duration}</span>
      </article>
    );
  }
}

export default Song;
