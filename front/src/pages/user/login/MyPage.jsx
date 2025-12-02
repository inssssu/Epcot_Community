// src/pages/user/MyPage.jsx
import { useNavigate } from 'react-router-dom';
import Banner from '../../../components/Banner.jsx';
import '../../../App.css';

const dummyUser = {
  name: '황인수',
  position: '개발팀 · 사원',
  email: 'insu.hwang@epcot.com',
  phone: '010-1234-5678',
  joinedAt: '2023-03-01',
  postCount: 12,
  commentCount: 34,
};

const dummyMyBoards = [
  {
    id: 201,
    title: '커뮤니티 UI 시안 공유',
    createdAt: '2025-07-03',
  },
  {
    id: 202,
    title: '개발팀 7월 일정 안내',
    createdAt: '2025-07-01',
  },
  {
    id: 203,
    title: '파일 업로드 기능 개선 제안',
    createdAt: '2025-06-27',
  },
  {
    id: 204,
    title: '사내 커뮤니티 사용 가이드 초안',
    createdAt: '2025-06-20',
  },
];

export default function MyPage() {
  const navigate = useNavigate();

  const goMain = () => navigate('/');
  const goBoardList = () => navigate('/board/list');
  const goFileBox = () => navigate('/file/list');
  const goMyPage = () => navigate('/mypage');

  const handleBoardClick = (id) => {
    navigate(`/board/detail/${id}`);
  };

  return (
    <div className="page">
      {/* 상단 배너 */}
      <Banner />
      {/* 본문 */}
      <main className="mypage-layout">
        {/* 프로필 카드 */}
        <section className="card mypage-profile-card">
          <div className="mypage-profile-header">
            <div className="mypage-avatar-big" />
            <div>
              <div className="mypage-name">{dummyUser.name}</div>
              <div className="mypage-position">{dummyUser.position}</div>
            </div>
          </div>

          <div className="mypage-profile-body">
            <div className="mypage-info-row">
              <span className="mypage-info-label">이메일</span>
              <span className="mypage-info-value">{dummyUser.email}</span>
            </div>
            <div className="mypage-info-row">
              <span className="mypage-info-label">연락처</span>
              <span className="mypage-info-value">{dummyUser.phone}</span>
            </div>
            <div className="mypage-info-row">
              <span className="mypage-info-label">입사일</span>
              <span className="mypage-info-value">{dummyUser.joinedAt}</span>
            </div>
          </div>

          <div className="mypage-stat-row">
            <div className="mypage-stat-item">
              <span className="mypage-stat-label">작성한 게시글</span>
              <span className="mypage-stat-value">{dummyUser.postCount}</span>
            </div>
            <div className="mypage-stat-item">
              <span className="mypage-stat-label">작성한 댓글</span>
              <span className="mypage-stat-value">
                {dummyUser.commentCount}
              </span>
            </div>
          </div>

          <div className="mypage-profile-footer">
            <button className="btn-outline small">프로필 수정</button>
          </div>
        </section>

        {/* 내가 쓴 게시글 리스트 */}
        <section className="card mypage-board-card">
          <div className="mypage-board-header">
            <h1 className="mypage-board-title">내가 작성한 게시글</h1>
            <button
              className="bottom-card-link mypage-board-more"
              type="button"
              onClick={goBoardList}
            >
              전체 보기
            </button>
          </div>

          <ul className="mypage-board-list">
            {dummyMyBoards.length === 0 ? (
              <li className="mypage-board-empty">
                작성한 게시글이 없습니다.
              </li>
            ) : (
              dummyMyBoards.map((b) => (
                <li
                  key={b.id}
                  className="mypage-board-item"
                  onClick={() => handleBoardClick(b.id)}
                >
                  <div className="mypage-board-item-title">{b.title}</div>
                  <div className="mypage-board-item-meta">{b.createdAt}</div>
                </li>
              ))
            )}
          </ul>
        </section>
      </main>
    </div>
  );
}
