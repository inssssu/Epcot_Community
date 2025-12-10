import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/client";

function Header({ currentUser: propUser}) {
  const navigate = useNavigate();
  const location = useLocation();

  const [currentUser, setCurrentUser] = useState(propUser ?? null);
  
  const goMain = () => navigate('/');
  const goBoardList = () => navigate('/board/list');
  const goFileList = () => navigate('/file/list');
  const goSearch = () => navigate('/search')
  const goMyPage = () => navigate('/mypage');
  const goLogin = () => navigate('/login');
  
  const isMain = location.pathname === '/';
  const isBoard = location.pathname.startsWith('/board');
  const isFile = location.pathname.startsWith('/file');
  const isSearch = location.pathname.startsWith('/search');
  const isMyPage = location.pathname.startsWith('/mypage');

  const handleLogout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch (e) {
      console.error("로그아웃 실패 : ", e);
    } finally {
      localStorage.removeItem("currentUser");
      setCurrentUser(null);
      navigate('/login');
    }
  }

  useEffect(() => {
    if (propUser) {
      setCurrentUser(propUser);
      return;
    }

    const stored = localStorage.getItem("currentUser");
    if (stored) {
      try {
        const user = JSON.parse(stored);
        setCurrentUser(user);
      } catch (e) {
        console.error("currentUser 파싱 실패 : ", e);
        setCurrentUser(null);
      }
    } else {
      setCurrentUser(null);
    }
  }, [propUser, location.pathname]);
  
  return (
    <>
      <header className="banner">
        <div className="banner-left">
          <div className="banner-dot" />
          <div>
            <div className="banner-title">EPCOT Company Community</div>
            <div className="banner-sub">
              파일 업로드 · 공지 · 부서 소통을 한 곳에서  
            </div>
          </div>
        </div>

        <div className="banner-right">
          <button 
            className={`banner-nav ${isMain ? "active" : ""}`}
            onClick={goMain}
          >
            메인
          </button>
          <button 
            className={`banner-nav ${isBoard ? "active" : ""}`}
            onClick={goBoardList}
          >
            게시판
          </button>
          <button 
            className={`banner-nav ${isFile ? "active" : ""}`}
            onClick={goFileList}>
            파일함
          </button>
          <button
            className={`banner-nav ${isSearch ? "active" : ""}`}
            onClick={goSearch}
          >
            검색
          </button>

          {/* 로그인된 경우만 마이페이지와 유저 하이라이트 */}
          {currentUser && (
            <button
              currentUser={currentUser}
              className={`banner-nav ${isMyPage ? "active" : ""}`}
              onClick={goMyPage}
            >
              마이페이지
            </button>
          )}

          {currentUser ? (
            <div className="avatar-chip">
              <div className="avatar-circle" onClick={goMyPage}/>
              <span className="avatar-name" onClick={goMyPage}>
                {currentUser.name} 님
              </span>
              <button className="banner-logout-btn" onClick={handleLogout}>
                로그아웃
              </button>
            </div>
          ) : (
            <button className="banner-login-btn" onClick={goLogin}>
              로그인
            </button>
          )}
        </div>

      </header>
    </>
  )
}

export default Header;      