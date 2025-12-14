import SongCard from "./SongCard";

function ItemList({ songs, onDelete, onToggleFavorite, onEdit }) {
  return (
    <div style={styles.listContainer}>
      <h2 style={styles.heading}>Şarkı Listesi</h2>

      {songs.length === 0 && (
        <p style={styles.emptyMessage}>Henüz şarkı eklenmedi 🎵</p>
      )}

      {songs.map((song) => (
        <SongCard
          key={song.id}
          song={song}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

const styles = {
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginTop: '20px',
  },
  heading: {
    textAlign: 'center',
    fontSize: '24px',
    fontWeight: '700',
    color: '#1c7ed6',
    marginBottom: '10px',
  },
  emptyMessage: {
    textAlign: 'center',
    fontSize: '18px',
    color: '#868e96',
    marginTop: '20px',
  },
};

export default ItemList;