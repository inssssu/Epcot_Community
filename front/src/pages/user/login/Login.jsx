import { useNavigate } from 'react-router-dom';
import '../../../App.css';
import { useState } from 'react';

export default function Login() {

  const navigate = useNavigate();

  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: 실제 로그인 API 호출
    console.log('로그인 시도:', loginId, password);

    // 임시: 로그인 성공했다고 가정하고 대시보드로 이동
    navigate('/');
  };

  const goJoin = () => {
    // TODO: 회원가입 페이지 라우트로 변경
    navigate('/join');
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        {/* 로고 영역 */}
        <div className="login-logo">
          <div className="login-logo-mark" />
          <div className="login-logo-text">
            <span className="login-logo-main">EPCOT Community</span>
            <span className="login-logo-sub">
              파일 업로드 · 공지 · 부서 소통을 한 곳에서
            </span>
          </div>
        </div>

        {/* 폼 */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="loginId" className="login-label">
              아이디
            </label>
            <input
              id="loginId"
              type="text"
              className="login-input"
              placeholder="사번 또는 아이디를 입력하세요."
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label htmlFor="password" className="login-label">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              className="login-input"
              placeholder="비밀번호를 입력하세요."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="login-actions">
            <button type="submit" className="btn-primary login-btn-main">
              로그인
            </button>
            <button
              type="button"
              className="btn-outline login-btn-sub"
              onClick={goJoin}
            >
              회원가입
            </button>
          </div>
        </form>

        <p className="login-footer-text">
          사내 계정으로 로그인이 어려운 경우, IT 지원팀에 문의해 주세요.
        </p>
      </div>
    </div>
  );
}