function SongCard({ song, onDelete, onToggleFavorite, onEdit }) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.songInfo}>
          <strong style={styles.title}>{song.name}</strong>
          <span style={styles.separator}> - </span>
          <span style={styles.artist}>{song.artist}</span>
        </div>
        <span
          onClick={() => onToggleFavorite(song.id)}
          style={{
            ...styles.heart,
            color: song.isFavorite ? "#e03131" : "#adb5bd",
          }}
          title={song.isFavorite ? "Favoriden kaldır" : "Favori ekle"}
        >
          {song.isFavorite ? "♥" : "♡"}
        </span>
      </div>

      <div style={styles.buttons}>
        <button style={styles.editBtn} onClick={() => onEdit(song)}>
          Düzenle
        </button>
        <button style={styles.deleteBtn} onClick={() => onDelete(song.id)}>
          Sil
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "15px",
    marginBottom: "20px",
    border: "1px solid #dee2e6",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  songInfo: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontStyle: "italic",
    fontSize: "16px",
  },
  title: {
    margin: 0,
    fontWeight: 600,
  },
  separator: {
    margin: 0,
  },
  artist: {
    color: "#495057",
  },
  heart: {
    cursor: "pointer",
    fontSize: "24px",
    transition: "transform 0.2s, color 0.2s",
  },
  buttons: {
    marginTop: "15px",
    display: "flex",
    gap: "10px",
  },
  editBtn: {
    padding: "10px 16px",
    background: "#228be6",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  deleteBtn: {
    padding: "10px 16px",
    background: "#fa5252",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
};

export default SongCard;