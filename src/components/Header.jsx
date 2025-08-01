import styles from '../css/Header.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMusic } from '@fortawesome/free-solid-svg-icons';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <FontAwesomeIcon icon={faMusic} />
      </div>
      <div>
        <h1 className={styles.appName}>MyTunes</h1>
        <p className={styles.slogan}>Search for songs and create playlists</p>
      </div>
    </header>
  );
}

export default Header;