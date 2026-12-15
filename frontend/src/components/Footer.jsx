import "../styles/Footer.css";
import logo from "../assets/images/frog-purple-purple.png";
import iconGithub from "../assets/icons/github-brands-solid-full 1.png";
import iconInstagram from "../assets/icons/instagram-brands-solid-full 1.png";
import iconLinkedin from "../assets/icons/square-linkedin-brands-solid-full 1.png";
import iconX from "../assets/icons/x-twitter-brands-solid-full 1.png";

export default function Footer() {

  return (
    <>
      <footer>
        <div className="footer-container">
            <div className="footer-content footer-haut">
                <div className="footer-marque">
                    <div className="footer-logo">
                    <img src={logo} alt="Logo QLMR" />
                    <span className="footer-nom">QLMR</span>
                    </div>
                    <p>Le meilleur de la culture internet réunit en un seul et MEME endroit.</p>
                    <div className="footer-reseaux">
                    <a href="#" aria-label="X">
                        <img src={iconX}  />
                    </a>
                    <a href="#" aria-label="Instagram">
                        <img src={iconInstagram}  />
                    </a>
                    <a href="#" aria-label="LinkedIn">
                        <img src={iconLinkedin}  />
                    </a>
                    <a href="#" aria-label="GitHub">
                        <img src={iconGithub}  />
                    </a>
                    </div>
                </div>
                <div className="footer-colonnes">
            <div className="footer-colonne">
            <h4>Company</h4>
            <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Lien</a></li>
                <li><a href="#">Lien</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
            </div>
        </div>
        </div>
            <div className="footer-content footer-bas">
                <p>© 2025 QLMR, All rights reserved.</p>
                <ul className="footer-links">
                    <li><a href="/privacy">Privacy Policy</a></li>
                    <li><a href="/terms">Terms of Service</a></li>
                    <li><a href="/contact">Cookies Settings</a></li>
                </ul>
            </div>
        </div>
      </footer>
    </>
  )
}