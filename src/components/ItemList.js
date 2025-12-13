import SongCard from "./SongCard";

function ItemList({ songs, onDelete, onToggleFavorite, onEdit }) {
  return (
    <div>
      <h2>Şarkı Listesi</h2>

      {songs.length === 0 && <p>Henüz şarkı eklenmedi.</p>}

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

export default ItemList;
