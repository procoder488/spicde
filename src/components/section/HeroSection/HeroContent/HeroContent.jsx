import styles from './HeroContent.module.css'
function HeroContent(){
    return(
    <div className={styles.heroContent}>
      <p className={styles.subTitle}>
        Authentic Kerala Export Quality
      </p>
      <h2 className={styles.greenText}>
        Fresh Cardamom
      </h2>
      <h1 className={styles.title}>
        Straight From Kerala Farms
      </h1>
      <p className={styles.description}>
       Discover handpicked green cardamom and authentic spices sourced directly from trusted farmers. Pure aroma, rich flavor, and premium quality delivered from the spice gardens to your kitchen.
      </p>
      <div className={styles.buttons}>
        <button className={styles.primaryBtn}>
          Shop Premium Spices
        </button>

        <button className={styles.secondaryBtn}>
          Explore Cardamom
        </button>
      </div>

    </div>
    )
}
export default HeroContent