import api from "../../api/axios"
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export default function LoginCard({ onLogin }: { onLogin: () => void }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { login } = useAuth();

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const response = await api.post("auth/login", {
      email: formData.email,
      password: formData.password,
    });

    if (response.status === 200) {
      onLogin();
      login(
        response.data.accessToken,
        response.data.user,
        response.data.accessTokenExpiresAt
      );
    }

  }
  return (
    <section className="auth-card" id="auth" aria-label="로그인">
      <div className="section-heading">
        <span>NEXORA ID</span>
        <span>WELCOME BACK</span>
      </div>
      <div className="auth-card-body">
        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <label>
            이메일
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <label>
            비밀번호
            <input
              type="password"
              name="password"
              placeholder="8자 이상 입력"
              autoComplete="current-password"
              minLength={8}
              required
              value={formData.password}
              onChange={handleChange}
            />
          </label>
          <button className="primary-button form-submit" type="submit">
            로그인
          </button>
          <button className="kakao-login" type="button" onClick={onLogin}>
            <span className="kakao-icon" aria-hidden="true" />
            카카오 계정으로 로그인
          </button>
        </form>
        <p className="signup-prompt">
          아직 계정이 없나요? <a href="#signup">회원가입</a>
        </p>
      </div>
    </section>
  );
}
