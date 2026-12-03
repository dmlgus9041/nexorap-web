import WingMark from "../common/WingMark";

export default function Header({ showHomeLink = false }: { showHomeLink?: boolean }) {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="NEXORA 홈">
        <span className="brand-mark">
          <WingMark />
        </span>
        NEXORA
      </a>
      {showHomeLink && (
        <a className="login-button" href="#">
          홈으로 <span aria-hidden="true">←</span>
        </a>
      )}
    </header>
  );
}
