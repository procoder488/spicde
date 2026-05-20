import HeroImage from './HeroImage/HeroImage'
import styles from './HeroSection.module.css'
import HeroContent from './HeroContent/HeroContent'
function HeroSection(){
    return(
    <section className={styles.heroSection}>
      <HeroImage />
      <HeroContent />
    </section>)
}
export default HeroSection