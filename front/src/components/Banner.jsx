import { useNavigate } from "react-router-dom";

function header() {
  const navigate = useNavigate();

  const goMain = () => navigate('/');
  const goBoardList = () => navigate('/boardList');
  const goFileList = () => navigate('/fileList');
  const goMyPage = () => navigate('/myPage');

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
          <button className="banner-nav active" onClick={goMain}>메인</button>
          <button className="banner-nav" onClick={goBoardList}>게시판</button>
          <button className="banner-nav" onClick={goFileList}>파일함</button>
          <button className="banner-nav" onClick={goMyPage}>마이페이지</button>

          <div className="avatar-chip">
            <div className="avatar-circle"/>
            <span className="avatar-name">황인수 님</span>
          </div>
        </div>
      </header>
    </>
  )
}

export default header;      