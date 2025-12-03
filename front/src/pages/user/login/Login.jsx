import { useNavigate } from 'react-router-dom';
import '../../../App.css';
import { useState } from 'react';
import api from '../../../api/client';

export default function Login() {

  const navigate = useNavigate();

  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!loginId || !password) {
      setErrorMsg('아이디와 비밀번호를 입력해 주세요');
      return;
    }
    
    try {
      setLoading(true);

      const res = await api.post('/api/auth/login', {
        loginId,
        password,
      });

      console.log('로그인 성공:', res.data);

      localStorage.setItem(
        'currentUser',
        JSON.stringify({
          id: res.data.id,
          loginId: res.data.loginId,
          name: res.data.name,
          role: res.data.role,
          phone: res.data.phone,
          createdAt: res.data.createdAt
        })
      );

      alert(`${res.data.name}님 환영합니다`);
      navigate('/');

    } catch(err) {
      console.error('로그인 실패 : ', err);

      const message = 
        err.response?.data?.message ||
        err.response?.data?.error || 
        '아이디 또는 비밀번호를 확인해 주세요';

      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const goJoin = () => {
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

          {/* 에러 메세지 */}
          {errorMsg && (
            <div style={{ color: '#e05b5b', fontSize: 12, marginTop: 6 }}>
              {errorMsg}
            </div>
          )}

          <div className="login-actions">
            <button 
              type="submit"
              className="btn-primary login-btn-main"
              disabled={loading}
            >
              {loading ? '로그인 중' : '로그인'}
            </button>
            <button
              type="button"
              className="btn-outline login-btn-sub"
              onClick={goJoin}
              disabled={loading}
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