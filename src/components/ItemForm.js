import { useState, useEffect } from "react";

function ItemForm({ onAdd, onUpdate, editingSong }) {
  const [name, setName] = useState("");
  const [artist, setArtist] = useState("");

  // Düzenleme modunda formu otomatik doldur
  useEffect(() => {
    if (editingSong) {
      setName(editingSong.name);
      setArtist(editingSong.artist);
    } else {
      setName("");
      setArtist("");
    }
  }, [editingSong]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !artist) {
      alert("Lütfen tüm alanları doldurun.");
      return;
    }

    if (editingSong) {
      // GÜNCELLEME
      onUpdate({
        id: editingSong.id,
        name,
        artist,
        isFavorite: editingSong.isFavorite,
      });
    } else {
      // EKLEME
      onAdd({ name, artist });
    }

    // Formu temizle
    setName("");
    setArtist("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>{editingSong ? "Şarkıyı Düzenle" : "Yeni Şarkı Ekle"}</h2>

      <input
        style={styles.input}
        type="text"
        placeholder="Şarkı adı"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        style={styles.input}
        type="text"
        placeholder="Sanatçı"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
      />

      <button style={styles.btn} type="submit">
        {editingSong ? "Güncelle" : "Ekle"}
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  btn: {
    padding: "10px",
    background: "#4dabf7",
    border: "none",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default ItemForm;
