import styles from "../css/Playlist.module.css";
import TrackList from "./TrackList";
export default function Playlist({
  songs,
  onRemoveSong,
  onAddSong,
  playlistName,
  changePlaylistName,
}) {
  return (
    <div className={styles.playlist}>
      <div>
        <input
          type="text"
          value={playlistName}
          onChange={(e) => changePlaylistName(e.target.value)}
        />
      </div>
      <TrackList
        tracks={songs}
        onAddSong={undefined}
        onRemoveSong={onRemoveSong}
        isRemoval={true}
      />
    </div>
  );
}
// Your Jammming web app should display the song name, artist, and album for each track in the results list.
