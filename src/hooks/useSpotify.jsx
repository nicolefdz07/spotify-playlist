import { useState } from "react";
import Spotify from "../utils/spotifyAPI";
function useSpotify(){
  const [searchTerm, setSearchTerm] = useState("");
  const [myPlaylistSongs, setMyPlaylistSongs] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [playlistName, setPlaylistName] = useState("My Playlist");

  const handleSearch = async (term) => {
    setSearchTerm(term);
    if (!term) return setTracks([]);
    const results = await Spotify.search(term);
    setTracks(results);
    console.log(results);
  };

  const onAddSong = (song) => {
    const songExist = myPlaylistSongs.some(
      (existingSong) => existingSong.id === song.id
    );
    if (!songExist) {
      setMyPlaylistSongs([...myPlaylistSongs, song]);
      console.log("adding song to my playlist");
    } else {
      console.log("Song already exists in the playlist");
    }
  };
  const onRemoveSong = (track) => {
    setMyPlaylistSongs(myPlaylistSongs.filter((song) => song.id !== track.id));
    console.log("removing song from my playlist", track.name);
  };
  const changePlaylistName = (name) => {
    setPlaylistName(name);
  };
  return {
    searchTerm,
    setSearchTerm,
    myPlaylistSongs,
    setMyPlaylistSongs,
    tracks,
    setTracks,
    playlistName,
    setPlaylistName,
    handleSearch,
    onAddSong,
    onRemoveSong,
    changePlaylistName,
  };
}
export default useSpotify;