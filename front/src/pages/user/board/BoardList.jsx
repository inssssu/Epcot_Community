// src/pages/BoardListPage.jsx
import { useEffect, useState } from 'react';
import '../../../App.css'; // 이미 만든 메인 스타일 재사용
import Banner from '../../../components/Banner.jsx';
import { useNavigate } from 'react-router-dom';
import api from '../../../api/client.js';

const NOTICE_PAGE_SIZE = 5;
const POST_PAGE_SIZE = 10;

// // 임시 더미 데이터 (나중에 API로 교체)
// const dummyNotices = [
//   { id: 1, title: '7월 조직개편 안내', author: '관리부', createdAt: '2025-07-02', views: 132 },
//   { id: 2, title: '복지포인트 정산 일정', author: 'HR팀', createdAt: '2025-06-30', views: 98 },
//   { id: 3, title: '보안 교육 이수 필수 안내', author: 'IT보안팀', createdAt: '2025-06-27', views: 210 },
//   { id: 4, title: '사내 커뮤니티 오픈 공지', author: '운영팀', createdAt: '2025-06-25', views: 85 },
//   { id: 5, title: '야근 식대 정책 변경', author: '경영지원팀', createdAt: '2025-06-20', views: 77 },
//   { id: 6, title: '전사 워크샵 일정 안내', author: '인사팀', createdAt: '2025-06-15', views: 140 },
// ];

// const dummyPosts = [
//   { id: 101, title: '개발 1팀 주간 회의록 공유', author: '개발1팀', createdAt: '2025-07-03', views: 23 },
//   { id: 102, title: '영업팀 6월 매출 주요 이슈', author: '영업기획팀', createdAt: '2025-07-02', views: 42 },
//   { id: 103, title: '디자인 가이드 업데이트 초안', author: '디자인팀', createdAt: '2025-07-01', views: 19 },
//   // ... 필요하면 더 추가
// ];

function paginate(list, page, pageSize) {
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className="pagination">
      <button
        className="page-nav-btn"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
      >
        이전
      </button>
      {pages.map((p) => (
        <button
          key={p}
          className={p === current ? 'page-btn active' : 'page-btn'}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        className="page-nav-btn"
        disabled={current === total}
        onClick={() => onChange(current + 1)}
      >
        다음
      </button>
    </div>
  );
}

function formatDate(value) {
  if (!value) return '';
  return value.toString().slice(0, 10);
}

export default function BoardList() {
  const [noticePage, setNoticePage] = useState(1);
  const [postPage, setPostPage] = useState(1);

  const [notices, setNotices] = useState([]);
  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // 최신 작성일 기준 내림차순 정렬
  const sortedNotices = [...notices].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const noticeTotalPages = Math.ceil(sortedNotices.length / NOTICE_PAGE_SIZE) || 1;
  const postTotalPages = Math.ceil(sortedPosts.length / POST_PAGE_SIZE) || 1;

  const pagedNotices = paginate(sortedNotices, noticePage, NOTICE_PAGE_SIZE);
  const pagedPosts = paginate(sortedPosts, postPage, POST_PAGE_SIZE);

  const goBoardWrite = () => navigate('/board/write');
  const goPostDetail = (postId) => {
    navigate(`/board/detail/${postId}`);
  }

  useEffect(() => {
    const fetchBoardList = async () => {
      try {
        setLoading(true);
        setError(null);   

        const res = await api.get('/api/board/list');

        const data = res.data || {};
        setNotices(data.notices || []);
        setPosts(data.posts || []);
        console.log(res.data);
      } catch (e) {
        console.error('게시글 목록 조회 실패 : ', e);
        setError('게시글 목록을 불러오는 중 오류가 발생했습니다');
      } finally {
        setLoading(false);
      }
    };

    fetchBoardList();
  }, []);

  return (
    <div className="page">
      {/* 상단 배너 - 메인과 동일, "게시판" 탭만 active */}
      <Banner />

      <main className="board-layout">
        {/* 공지사항 영역 */}
        <section className="card board-section">
          <div className="board-section-header">
            <h1 className="board-section-title">공지사항</h1>
          </div>

          <table className="board-table">
            <thead>
              <tr>
                <th style={{ width: '60%' }}>제목</th>
                <th style={{ width: '15%' }}>작성자</th>
                <th style={{ width: '15%' }}>작성일</th>
                <th style={{ width: '10%', textAlign: 'right' }}>조회수</th>
              </tr>
            </thead>
            <tbody>
              {pagedNotices.length === 0 ? (
                <tr>
                  <td colSpan={4} className="board-empty">
                    등록된 공지사항이 없습니다.
                  </td>
                </tr>
              ) : (
                pagedNotices.map((notice) => (
                  <tr key={notice.id}>
                    <td className="board-title-cell">
                      <span className="badge-notice">공지</span>
                      {notice.title}
                    </td>
                    <td>{notice.author}</td>
                    <td>{formatDate(notice.createdAt)}</td>
                    <td style={{ textAlign: 'center' }}>{notice.views}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <Pagination
            current={noticePage}
            total={noticeTotalPages}
            onChange={setNoticePage}
          />
        </section>

        {/* 일반 게시글 영역 */}
        <section className="card board-section">
          <div className="board-section-header">
            <h1 className="board-section-title">전체 게시글</h1>
            <button className="btn-primary board-write-btn" onClick={goBoardWrite}>✏️ 새 글 작성</button>
          </div>

          <table className="board-table">
            <thead>
              <tr>
                <th style={{ width: '8%' }}>번호</th>
                <th style={{ width: '52%' }}>제목</th>
                <th style={{ width: '15%' }}>작성자</th>
                <th style={{ width: '15%', textAlign: 'center' }}>작성일</th>
                <th style={{ width: '10%', textAlign: 'center' }}>조회수</th>
              </tr>
            </thead>
            <tbody>
              {pagedPosts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="board-empty">
                    등록된 게시글이 없습니다.
                  </td>
                </tr>
              ) : (
                pagedPosts.map((post, idx) => {
                  const indexInAll = (postPage - 1) * POST_PAGE_SIZE + idx;
                  
                  const number = posts.length - indexInAll;

                  return (
                    <tr 
                      key={post.id}
                      className='board-row-clickable'
                      onClick={() => goPostDetail(post.id)}
                    >
                      <td>{number}</td>
                      <td className="board-title-cell">
                        <span className='board-title-text'>{post.title}</span>
                      </td>
                      <td>{post.author}</td>
                      <td style={{ textAlign: 'center' }}>{formatDate(post.createdAt)}</td>
                      <td style={{ textAlign: 'center' }}>{post.views}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>

          <Pagination
            current={postPage}
            total={postTotalPages}
            onChange={setPostPage}
          />
        </section>
      </main>
    </div>
  );
}
