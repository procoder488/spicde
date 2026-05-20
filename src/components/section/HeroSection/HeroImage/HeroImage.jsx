import styles from './HeroImage.module.css'
import '../../../../constants/color.css'
import image from '../../../../assets/herosectionImage.png'
function HeroImage(){
    return(
           <div className={styles.heroImage}>
              <img src={image} alt="Cardamom" className={styles.image}/>
            </div>
            )
}
export default HeroImage