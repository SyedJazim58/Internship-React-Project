import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Movie App</h1>
      <p className={styles.subtitle}>Discover, browse, and save your favorite movies.</p>
    </main>
  );
}
