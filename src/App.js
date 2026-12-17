import React, { Component } from 'react';
import Header from './components/Header';
import Song from './components/Song';
import './App.css';

class App extends Component {
  componentDidMount() {
    console.log('La aplicación Mi Biblioteca Musical se ha cargado correctamente.');
  }

  render() {
    return (
      <div className="app-container">
        <Header />

        <main className="songs-list">
          <Song
            title="Faded"
            artist="Alan Walker"
            album="Different World"
            duration="3:32"
          />
          <Song
            title="Flashing Lights"
            artist="Kanye West"
            album="Graduation"
            duration="3:57"
          />
          <Song
            title="Belanova"
            artist="Peso Pluma & Tito Double P"
            album="Éxodo"
            duration="2:44"
          />
        </main>
      </div>
    );
  }
}

export default App;