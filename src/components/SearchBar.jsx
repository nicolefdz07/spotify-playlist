import styles from '../css/SearchBar.module.css';


export default function SearchBar( {onSubmit, searchTerm, setSearchTerm} ) {



  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit=(e)=>{
    e.preventDefault();
    onSubmit(searchTerm);
    setSearchTerm(''); 
    console.log(`Search submitted for: ${searchTerm}`);
  
  }
  return (
    <form onSubmit={handleSubmit} className={styles.searchbar}>
      <input
  
        value={searchTerm}
        onChange={handleChange}
        type="text"
        placeholder="Search for a song or artist"
      />
      <button className={styles.btn} type="submit">
        Search
      </button>
    </form>
  );
}
