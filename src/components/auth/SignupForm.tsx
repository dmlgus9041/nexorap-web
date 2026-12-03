export default function SignupForm() {
  return (
    <section className="signup-card" aria-label="회원가입 양식">
      <div className="section-heading">
        <span>CREATE ACCOUNT</span>
        <span>NEW RUNNER</span>
      </div>
      <form className="auth-form signup-page-form" onSubmit={(event) => event.preventDefault()}>
        <label>
          닉네임
          <input type="text" placeholder="게임에서 사용할 이름" autoComplete="nickname" required />
        </label>
        <label>
          이메일
          <input type="email" placeholder="name@example.com" autoComplete="email" required />
        </label>
        <label>
          비밀번호
          <input
            type="password"
            placeholder="8자 이상 입력"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>
        <label>
          비밀번호 확인
          <input
            type="password"
            placeholder="비밀번호를 다시 입력"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>
        <button className="primary-button form-submit" type="submit">
          회원가입
        </button>
      </form>
      <p className="signup-prompt">
        이미 계정이 있나요? <a href="#auth">로그인</a>
      </p>
    </section>
  );
}
