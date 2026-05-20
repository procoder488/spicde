import styles from './NavBar.module.css'
import logo from '../../../assets/logo.jpg'
import "../../../constants/color.css"
import InstagramIcon from '../../../assets/instagram.svg'
import WhatsappIcon from '../../../assets/whatsapp.svg'
import CallIcon from '../../../assets/call.svg'
function NavBar(){
    return(
        <nav className={styles.navBar}>
            <img src={logo} alt="logo" className={styles.logo}/>
            <ul className={styles.navLinks}>
              <li>Home</li>
              <li>Spices</li>
              <li>About Us</li>
              <li>Contact Us</li>
            </ul>
            <div className={styles.actions}>
                <button className={styles.icon}>
                    <img src={InstagramIcon} alt="instagram-icon" />
                </button>
                <button className={styles.icon}>
                    <img src={WhatsappIcon} alt="whatsapp-icon" />
                </button>
                <button className={styles.icon}>
                    <img src={CallIcon} alt="call-icon" />
                </button>
            </div>

        </nav>
    )
}
export default NavBar