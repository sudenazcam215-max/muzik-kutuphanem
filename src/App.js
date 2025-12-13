import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [songs, setSongs] = useState(() => {
    const saved = localStorage.getItem("songs");
    return saved ? JSON.parse(saved) : [];
  });

  const [searchText, setSearchText] = useState("");
  const [editingSong, setEditingSong] = useState(null);

  useEffect(() => {
    localStorage.setItem("songs", JSON.stringify(songs));
  }, [songs]);

  const addSong = (song) => {
    const newSong = {
      id: Date.now(),
      name: song.name,
      artist: song.artist,
      isFavorite: false,
    };
    setSongs((prev) => [...prev, newSong]);
  };

  const deleteSong = (id) => {
    setSongs((prev) => prev.filter((song) => song.id !== id));
  };

  const toggleFavorite = (id) => {
    setSongs((prev) =>
      prev.map((song) =>
        song.id === id ? { ...song, isFavorite: !song.isFavorite } : song
      )
    );
  };

  const startEditing = (song) => {
    setEditingSong(song);
  };

  const updateSong = (updatedSong) => {
    setSongs((prev) =>
      prev.map((song) => (song.id === updatedSong.id ? updatedSong : song))
    );
    setEditingSong(null);
  };

  const filteredSongs = songs.filter(
    (song) =>
      song.name.toLowerCase().includes(searchText.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="container">
      <Navbar />

      <input
        type="text"
        placeholder="Şarkı veya sanatçı ara..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="search-input"
      />

      <ItemForm
        onAdd={addSong}
        onUpdate={updateSong}
        editingSong={editingSong}
      />

      <ItemList
        songs={filteredSongs}
        onDelete={deleteSong}
        onToggleFavorite={toggleFavorite}
        onEdit={startEditing}
      />

      <Footer />
    </div>
  );
}

export default App;
