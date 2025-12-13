function SongCard({ song, onDelete, onToggleFavorite, onEdit }) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        {/* Şarkı adı ve sanatçı aynı satırda, boşluk minimal */}
        <div style={styles.songInfo}>
          <strong style={styles.title}>{song.name}</strong>
          <span style={styles.separator}> - </span>
          <span style={styles.artist}>{song.artist}</span>
        </div>

        {/* Favori Kalp */}
        <span
          onClick={() => onToggleFavorite(song.id)}
          style={{
            ...styles.heart,
            color: song.isFavorite ? "#e03131" : "#868e96",
          }}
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
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
    border: "1px solid #dee2e6",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    transition: "0.2s",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  songInfo: {
    display: "flex",
    alignItems: "center",
    gap: "4px", // boşluğu küçülttük
    fontStyle: "italic", // hafif eğik yazı
  },

  title: {
    margin: 0,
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
    transition: "0.2s",
  },

  buttons: {
    marginTop: "15px",
    display: "flex",
    gap: "10px",
  },

  editBtn: {
    padding: "8px 14px",
    background: "#228be6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  deleteBtn: {
    padding: "8px 14px",
    background: "#fa5252",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default SongCard;
