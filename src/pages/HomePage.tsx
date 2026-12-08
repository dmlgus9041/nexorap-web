import LoginCard from "../components/auth/LoginCard";
import PlayerCard from "../components/auth/PlayerCard";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import RankingCard from "../components/ranking/RankingCard";

export default function HomePage({
  isLoggedIn,
  onLogin,
  onLogout,
}: {
  isLoggedIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
}) {
  const downloadGame = () => {
    window.location.href =
      "http://218.155.134.52/game/Build.zip";
  };

  return (
    <main className="site-shell">
      <Header />

      <div className="page-grid">
        <section className="hero" aria-labelledby="hero-title">
          <div className="status-pill">
            <span />
            SEASON 01 · LIVE
          </div>
          <h1 id="hero-title">
            BEYOND
            <br />
            <span>THE LIMIT.</span>
          </h1>
          <div className="play-actions">
            {isLoggedIn && (
              <div className="desktop-game-actions">
                <button className="install-button" type="button" onClick={downloadGame}>
                  게임 설치
                </button>
                <a
                  className="primary-button"
                  id="startGame"
                  href="nexorap-game://start"
                >
                  게임 실행
                  <span className="play-icon" aria-hidden="true" />
                </a>
              </div>
            )}
            <div className="mobile-notice">
              <span className="notice-icon">!</span>
              <div>
                <strong>게임은 PC에서만 실행할 수 있어요</strong>
                <p>PC 브라우저로 접속해 플레이하세요.</p>
              </div>
            </div>
          </div>
        </section>

        <aside className="dashboard" aria-label="계정 및 랭킹 정보">
          {isLoggedIn ? <PlayerCard onLogout={onLogout} /> : <LoginCard onLogin={onLogin} />}
          {isLoggedIn && <RankingCard />}
        </aside>
      </div>

      <Footer />
    </main>
  );
}
