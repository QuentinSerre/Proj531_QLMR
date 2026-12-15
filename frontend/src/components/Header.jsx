import "../styles/header.css";

export default function Header() {
  return (
    <>
      <div id="header-container">
        <div id="header-logo">
          <img id="img-logo" src="/src/assets/images/violet-bleu.png" />
          <p id="name-logo">QLMR</p>
        </div>

        <div id="connected-items-container">
          <div className="connected-items">
            <a href="">Quizz</a>
          </div>

          <div className="connected-items">
            <a href="">Leaderboard</a>
          </div>

          <div className="connected-items">
            <a href="">Profil</a>
          </div>

          <div className="connected-items" id="deconnexion-btn">
            <img
              id="img-deconnexion-icon"
              src="/src/assets/icons/deconnexion-icon.png"
            />
            <p>Deconnexion</p>
          </div>
        </div>

        <div id="disconnected-items-container"></div>
      </div>
    </>
  );
}
