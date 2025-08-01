import TrackList from "./TrackList";
 


export default function SearchResults({ results , onAddSong, onRemoveSong }) {
  

  
  return (
    <div >
      <h1>Results</h1>

      {/* this is the list that is not the playlist */}
      <TrackList 
      tracks={results} 
      onRemoveSong={undefined}
      onAddSong={onAddSong} 
      isRemoval={false} />
    </div>
  );
}
