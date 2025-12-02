import { useNavigate } from 'react-router-dom';
import '../../../App.css';
import { useState } from 'react';
import api from '../../../api/client';

export default function FileList() {
  const navigate = useNavigate();

  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [passwordCheck, setPasswordCheck] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!loginId || !password || !name) {
      setErrorMsg('아이디, 비밀번호, 이름은 필수 입력 항목입니다.');
      return;
    }

    if (password != passwordCheck) {
      setErrorMsg('비밀번호가 일치하지 않습니다.');
      return;
    }

    try {
      setLoading(true);

      const res = await api.post('/api/auth/join', {
        loginId,
        password,
        name,
        phone,
      });
    
      console.log('회원가입 성공: ', res.data);
      
      alert('회원가입이 완료되었습니다. 로그인 화면으로 이동합니다.');
      navigate('/login');
    } catch (err) {
      console.error('회원가입 실패 : ', err);

      const message =
      err.response?.data?.message ||
      err.response?.data?.error ||
      '회원가입 중 오류가 발생했습니다.';

      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const goLogin = () => {
    navigate('/login');
  };


  return (
    <div className="auth-page">
      <div className="login-card">
        {/* 로고 영역 (로그인과 동일 톤) */}
        <div className="login-logo">
          <div className="login-logo-mark" />
          <div className="login-logo-text">
            <span className="login-logo-main">EPCOT Community</span>
            <span className="login-logo-sub">
              신규 계정을 생성하고 사내 커뮤니티를 이용해 보세요.
            </span>
          </div>
        </div>

        {/* 폼 영역 */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="joinId" className="login-label">
              아이디
            </label>
            <input
              id="joinId"
              type="text"
              className="login-input"
              placeholder="사용하실 아이디를 입력하세요."
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label htmlFor="joinPw" className="login-label">
              비밀번호
            </label>
            <input
              id="joinPw"
              type="password"
              className="login-input"
              placeholder="비밀번호를 입력하세요."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label htmlFor="joinPw" className="login-label">
              비밀번호 확인
            </label>
            <input
              id="passwordCheck"
              type="password"
              className="login-input"
              placeholder="비밀번호를 입력하세요."
              value={passwordCheck}
              onChange={(e) => setPasswordCheck(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label htmlFor="joinName" className="login-label">
              이름
            </label>
            <input
              id="joinName"
              type="text"
              className="login-input"
              placeholder="이름을 입력하세요."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label htmlFor="joinPhone" className="login-label">
              연락처
            </label>
            <input
              id="joinPhone"
              type="tel"
              className="login-input"
              placeholder="예) 010-1234-5678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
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
              {loading ? '회원가입 중...' : '회원가입'}
            </button>
            <button
              type="button"
              className="btn-outline login-btn-sub"
              onClick={goLogin}
              disabled={loading}
            >
              이미 계정이 있으신가요? 로그인
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

