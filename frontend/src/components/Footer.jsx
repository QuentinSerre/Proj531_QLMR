import "../styles/Footer.css";

export default function Footer() {

  return (
    <>
      <footer>
        <div className="footer-container">
            <div className="footer-content footer-haut">
                <div className="footer-marque">
                    <div className="footer-logo">
                    <img src="/logo.png" alt="Logo QLMR" />
                    <span className="footer-nom">QLMR</span>
                    </div>
                    <p>Le meilleur de la culture internet réunit en un seul et MEME endroit.</p>
                    <div className="footer-reseaux">
                    <a href="#" aria-label="X">< /></a>
                    <a href="#" aria-label="Instagram"><FaInstagram /></a>
                    <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                    <a href="#" aria-label="GitHub"><FaGithub /></a>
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