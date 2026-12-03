import SignupForm from "../components/auth/SignupForm";
import Header from "../components/layout/Header";

export default function SignupPage() {
  return (
    <main className="site-shell">
      <Header showHomeLink />

      <section className="signup-page-content" aria-labelledby="signup-title">
        <div className="signup-intro">
          <div className="status-pill">
            <span />
            JOIN NEXORA
          </div>
          <h1 id="signup-title">
            새로운 모험을
            <br />
            시작해 보세요.
          </h1>
          <p>계정을 만들고 시즌 랭킹에 도전하세요.</p>
        </div>

        <SignupForm />
      </section>
    </main>
  );
}
