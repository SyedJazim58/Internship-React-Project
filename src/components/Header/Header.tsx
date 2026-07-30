import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.links}>
          <Link href="/" className={styles.link}>
            Home
          </Link>
          <Link href="/favourites" className={styles.link}>
            Favourites
          </Link>
        </div>

        <div className={styles.search}>
          <input
            type="text"
            placeholder="Search movies..."
            className={styles.input}
          />
          <button type="button" className={styles.button}>
            Search
          </button>
        </div>
      </nav>
    </header>
  );
}
