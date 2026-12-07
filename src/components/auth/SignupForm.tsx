import axios from "axios";
import api from "../../api/axios"
import { useState } from "react";

// TODO : 유효성 검사, 회원가입 실패 후 처리, 성공 후 처리 디자인

export default function SignupForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    passwordConfirm: "",
    nickname: "",
  });

  // 입력값 변경
  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 회원가입
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const response = await api.post("/auth/signup", {
      email: formData.email,
      password: formData.password,
      passwordConfirm: formData.passwordConfirm,
      nickname: formData.nickname
    });

    if (response.status === 201) {
      alert("회원가입이 완료되었습니다. 로그인해 주세요.");
      window.location.hash = ""
    }

  }

  return (
    <section className="signup-card" aria-label="회원가입 양식">
      <div className="section-heading">
        <span>CREATE ACCOUNT</span>
        <span>NEW RUNNER</span>
      </div>
      <form className="auth-form signup-page-form"
        onSubmit={handleSubmit}>
        <label>
          닉네임
          <input
            type="text"
            name="nickname"
            placeholder="게임에서 사용할 이름"
            autoComplete="nickname"
            required
            value={formData.nickname}
            onChange={handleChange}
          />
        </label>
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
            autoComplete="new-password"
            minLength={8}
            required
            value={formData.password}
            onChange={handleChange}
          />
        </label>
        <label>
          비밀번호 확인
          <input
            type="password"
            name="passwordConfirm"
            placeholder="비밀번호를 다시 입력"
            autoComplete="new-password"
            minLength={8}
            required
            value={formData.passwordConfirm}
            onChange={handleChange}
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
