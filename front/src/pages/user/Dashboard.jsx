import { useEffect, useMemo, useState } from 'react';
import '../../App.css';
import Banner from '../../components/Banner.jsx';
import QuickCard from '../../components/QuickCard.jsx';
import UserStat from '../../components/UserStat.jsx';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client.js';
import axios from 'axios';

const POST_PAGE_SIZE = 10;

function formatDate(value) {
  if (!value) return '';
  return value.toString().slice(0, 10);
}

function Dashboard() {
  const navigate = useNavigate();
  const goBoardWrite = () => navigate('/board/write');
  const goFileList = () => navigate('/file/list');
  const goBoardList = () => navigate('/board/list');

  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [files, setFiles] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const goPostDetail = (postId) => {
    console.log("postId : ", `/board/detail/${postId}`)
    navigate(`/board/detail/${postId}`);
  };

  const goFileDownload = (postId) => {
    navigate(`/board/detail/${postId}`);
  };

  const getThisWeekPostCount = (posts, user) => {
    if (!user) 0;

    const now = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(now.getDate() - 7);

    return posts.filter((post) => {
      if (post.author !== user?.name) return false;

      const created = new Date(post.createdAt);
      return created >= sevenDaysAgo && created <= now;
    }).length;
  };

  const thisWeekPostCount = useMemo(
    () => getThisWeekPostCount(posts, currentUser),
    [posts, currentUser]
  );

  useEffect(() => {
    const stored = localStorage.getItem("currentUser");
    const fetchRecent = async () => {
      const res = await api.get('/api/recent/post');
      const resFile = await api.get('/api/recent/file');

      console.log("res.data.posts : ", res.data.posts);
      console.log("resFile.data.fileList : ", resFile.data.fileList);

      setPosts(res.data.posts || []);
      setFiles(resFile.data.fileList || []);
    }
    fetchRecent();

    if (!stored) {
      setCurrentUser(null);
      return;
    }

    try {
      const user = JSON.parse(stored);
      setCurrentUser(user); 
      console.log("user : ", user)
    } catch (e) {
      console.error("currentUser 파싱 실패 : ", e);
      setCurrentUser(null);
    }

  }, []);

  // useEffect(() => {
  //   const fetchUserCard = async () => {
  //     try {
  //       setLoading(true);
  //       setError(null);

  //       const res = await api.get('/api/fff');
  //       const data = res.data || {};
  //       setMyPostCount(data.myPostCount);
  //       setMyPostFileCount(data.myPostFileCount);
  //     } catch (e) {
  //       console.error('정보 조회 오류 : ', e);
  //       setError("사용자 정보를 가져오는 중 오류가 발생했습니다");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchUserCard();
  // }, []);

  // useEffect(() => {
  //   const fetchRecent = async () => {
  //     const res = await api.get('/api/recent/post');
  //     setPosts(res.data || []);
  //   };

  //   fetchRecent();
  // })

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
            <button className="btn-primary" onClick={goBoardList}>게시판</button>
            <button className="btn-outline" onClick={goBoardWrite}>새 공지 작성</button>
            <button className="btn-outline" onClick={goFileList}>파일 업로드</button>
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

          <UserStat title="이번 주 작성 게시글" count={thisWeekPostCount}/>
          <UserStat title="업로드한 파일" count="0"/>
          <UserStat title="읽지 않은 공지" count="0"/>

          <p className="user-footer-text">
            오늘 처리해야 할 공지와 파일 업로드가 있다면 아래 빠른 메뉴에서 바로 진행해 주세요.
          </p>
        </aside>

        {/* center contents card */}
        <section className="quick-grid">
          
          <QuickCard 
            icon="💬"
            title="부서 게시판"
            desc="팀별 이슈 공유, 회의 안걸을 게시판에 남겨보세요"
            to="/board/list"
          />
          <QuickCard 
            icon="📝"
            title="공지글 작성"
            desc="전사/부서 공지, 업무 안내, 일정 변경 내용을 등록합니다"
            to="/board/write"
          />
          <QuickCard 
            icon="📁"
            title="파일 업로드"
            desc="회의 자료, 양식, 보고서를 한 번에 업로드합니다"
            to="/file/list"
          />
          <QuickCard 
            icon="🔍"
            title="문서/공지 검색"
            desc="제목, 작성자, 태그로 과거 공지와 파일을 빠르게 검색합니다"
            to="/search"
          />
        </section>

        {/* bottom content card */}
        <section className="bottom-grid">
          {/* notice list */}
          <article className="card">
            <div className="bottom-card-header">
              <h2 className="bottom-card-title">최근 게시글</h2>
              <span className="bottom-card-link" onClick={goBoardList}>전체 보기</span>
            </div>

            <table className='board-table'>
              <thead>
                <tr>
                  <th style={{ width: '65%' }}>제목</th>
                  <th style={{ width: '15%', textAlign: 'center' }}>작성자</th>
                  <th style={{ wodth: '20%', textAlign: 'center' }}>작성일</th>
                </tr>
              </thead>
              <tbody>
                {posts.slice(0, 5).map((post) => {
                  return (
                    <tr
                      key={post.id}
                      className='board-row-clickable'
                      onClick={() => goPostDetail(post.id)}
                    >
                      <th className='board-title-cell'>
                        <span className='board-title-text'>{post.title}</span>
                      </th>
                      <th>{post.author}</th>
                      <th>{formatDate(post.createdAt)}</th>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </article>

          {/* files list */}
          <aside className="card">
            <div className="bottom-card-header">
              <h2 className="bottom-card-title">최근 업로드 파일</h2>
              <span className="bottom-card-link" onClick={goFileList}>파일함 이동</span>
            </div>

            <table>
              <thead>
                <tr>
                  <th></th>
                </tr>
              </thead>
            </table>
          </aside>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;