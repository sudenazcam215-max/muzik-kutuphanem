import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import Footer from "./components/Footer";

function App() {
  const [songs, setSongs] = useState(() => {
    const storedSongs = localStorage.getItem("songs");
    return storedSongs ? JSON.parse(storedSongs) : [];
  });

  const [searchText, setSearchText] = useState("");
  const [editingSong, setEditingSong] = useState(null);

  useEffect(() => {
    localStorage.setItem("songs", JSON.stringify(songs));
  }, [songs]);

  const addSong = (song) => {
    setSongs(prev => [...prev, { id: Date.now(), ...song, isFavorite: false }]);
  };

  const deleteSong = (id) => {
    setSongs(prev => prev.filter(s => s.id !== id));
  };

  const toggleFavorite = (id) => {
    setSongs(prev =>
      prev.map(s => s.id === id ? { ...s, isFavorite: !s.isFavorite } : s)
    );
  };

  const startEditing = (song) => setEditingSong(song);
  const updateSong = (updatedSong) => {
    setSongs(prev => prev.map(s => s.id === updatedSong.id ? updatedSong : s));
    setEditingSong(null);
  };

  const filteredSongs = songs.filter(
    s => s.name.toLowerCase().includes(searchText.toLowerCase()) ||
         s.artist.toLowerCase().includes(searchText.toLowerCase())
  );

  const sortedSongs = [...filteredSongs].sort((a,b) => a.name.localeCompare(b.name));

  return (
    <div style={styles.appContainer}>
      <Navbar songs={songs.length} favorites={songs.filter(s => s.isFavorite).length} />

      <div style={styles.content}>
        <input
          type="text"
          placeholder="Şarkı veya sanatçı ara..."
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
          style={styles.searchInput}
        />

        <ItemForm
          onAdd={addSong}
          onUpdate={updateSong}
          editingSong={editingSong}
        />

        <ItemList
          songs={sortedSongs}
          onDelete={deleteSong}
          onToggleFavorite={toggleFavorite}
          onEdit={startEditing}
        />
      </div>

      <Footer />
    </div>
  );
}

const styles = {
  appContainer: {
    fontFamily: 'Arial, sans-serif',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #a8edea, #fed6e3)',
    backgroundImage: 'url(https://www.transparenttextures.com/patterns/diagmonds-light.png)',
    backgroundRepeat: 'repeat',
  },
  content: {
    maxWidth: '800px',
    margin: '30px auto',
    padding: '0 20px',
  },
  searchInput: {
    width: '100%',
    padding: '14px',
    borderRadius: '12px',
    border: '1px solid #ccc',
    fontSize: '16px',
    marginBottom: '20px',
    outline: 'none',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
    transition: '0.2s',
  },
};

export default App;
