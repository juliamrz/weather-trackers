import styles from './Loader.module.css';

const Loader = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>LOADER USING BOX SHADOW...</h1>
      <div className={styles.loader}></div>
    </div>
  )
}

export default Loader;
