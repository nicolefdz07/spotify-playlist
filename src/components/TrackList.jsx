import Track from "./Track";
import styles from '../css/TrackList.module.css';

export default function TrackList({ tracks, onAddSong, onRemoveSong, isRemoval }) {
  return (
    <div className={styles.trackList}>
      <ul>
        {tracks.map((track) => (
          <Track key={`playlist-${track.id}`} track={track} onRemoveSong={onRemoveSong} onAddSong={onAddSong} isRemoval={isRemoval}  />
        ))}
      </ul>
    </div>
  );
}
