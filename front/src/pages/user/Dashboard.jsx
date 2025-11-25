import { useEffect, useState } from 'react';
import '../../App.css';
import Banner from '../../components/Banner.jsx';
import QuickCard from '../../components/QuickCard.jsx';
import UserStat from '../../components/UserStat.jsx';

function Dashboard() {

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("currentUser");
    if(!stored) {
      setCurrentUser(null);
      return;
    }

    try {
      const user = JSON.parse(stored);
      setCurrentUser(user); 
      
    } catch (e) {
      console.error("currentUser 파싱 실패 : ", e);
      setCurrentUser(null);
    }
  }, []);

  return (
    <div className="page">
      {/* 상단 배너 */}
      <Banner currentUser={currentUser}/>

      {/* 메인 레이아웃 */}
      <div className="main-layout">

        {/* main issue */}
        <section className="card main-issue">
          <div>
            <div className="main-issue-label">MAIN ISSUE</div>
            <h1 className="main-issue-title">
              이번 주 필수 공지와 파일 업로드 안내
            </h1>
            <p className="main-issue-desc">
              전사 공지, 양식 파일 회의 자료를 이곳에서 한 번에 확인하고 업로드할 수 있습니다.
              신규 공지 작성과 부서별 파일 등록은 아래 버튼을 이용하세요.
            </p>
          </div>

          <div className="main-issue-actions">
            <button className="btn-primary">새 공지 작성</button>
            <button className="btn-outline">파일 업로드</button>
            <button className="btn-outline">게시판</button>
          </div>
        </section>

        {/* user info */}
        <aside className="card user-info">
          <div className="user-header">
            <div className="user-name">
              {currentUser ? currentUser.name : '로그인이 필요합니다'}
            </div>
            <div className="user-role">
              {currentUser ? currentUser.role || '사원' : 'EPCOT Company'}
            </div>
          </div>

          <UserStat />
          <UserStat />
          <UserStat />

          <p className="user-footer-text">
            오늘 처리해야 할 공지와 파일 업로드가 있다면 아래 빠른 메뉴에서 바로 진행해 주세요.
          </p>
        </aside>

        {/* center contents card */}
        <section className="quick-grid">
          <QuickCard />
          <QuickCard />
          <QuickCard />
          <QuickCard />
        </section>

        {/* bottom content card */}
        <section className="bottom-grid">
          {/* notice list */}
          <article className="card">
            <div className="bottom-card-header">
              <h2 className="bottom-card-title">최근 공지사항</h2>
              <span className="bottom-card-link">전체 보기</span>
            </div>
          </article>

          {/* files list */}
          <aside className="card">
            <div className="bottom-card-header">
              <h2 className="bottom-card-title">최근 업로드 파일</h2>
              <span className="bottom-card-link">파일함 이동</span>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;