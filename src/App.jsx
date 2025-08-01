
import "./App.css";
import SearchBar from "./components/SearchBar";
import Playlist from "./components/Playlist";
import SearchResults from "./components/SearchResults";
import styles from "./css/App.module.css";
import style from './css/Box.module.css';
import Header from "./components/Header";
import useSpotify from "./hooks/useSpotify";



function App() {

  const {
    searchTerm,
    setSearchTerm,
    myPlaylistSongs,
    tracks,
    playlistName,
    handleSearch,
    onAddSong,
    onRemoveSong,
    changePlaylistName
  } = useSpotify();


  
  return (
    <>
    <Header />
      <SearchBar
        onSubmit={handleSearch}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <div className={styles.resultsContainer}>
        <div className={style.Box}>
          <SearchResults
            results={tracks}
            onAddSong={onAddSong}
            onRemoveSong={onRemoveSong}
          />
        </div>
        <div className={style.Box}>
          <Playlist
            
            playlistName={playlistName}
            changePlaylistName={changePlaylistName}
            songs={myPlaylistSongs}
            onRemoveSong={onRemoveSong}
            onAddSong={onAddSong}
          />
        </div>
      </div>
    </>
  );
}

export default App;
