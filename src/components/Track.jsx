import styles from "../css/Track.module.css";
export default function Track({ track, onAddSong, onRemoveSong, isRemoval }) {
  const handleAddSong = () => {
    if (typeof onAddSong === "function") onAddSong(track);
  };
  const handleRemoveSong = () => {
    if (typeof onRemoveSong === "function") onRemoveSong(track);
  };

  return (
    <li className={styles.track}>
      <div className={styles.info}>
        <h2>{track.name}</h2>
        <h3>{track.artist}</h3>
        <p>{track.album.name}</p>
      </div>
      <button onClick={isRemoval ? handleRemoveSong : handleAddSong}>
        {isRemoval ? "-" : "+"}
      </button>
    </li>
  );
}
