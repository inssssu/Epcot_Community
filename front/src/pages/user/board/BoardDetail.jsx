

import '../../../App.css';
import Banner from '../../../components/banner.jsx';

// 임시 더미 데이터
const dummyPost = 
// {
//   id: 101,
//   title: '개발 1팀 주간 회의록 공유',
//   author: '개발1팀',
//   createdAt: '2025-07-03',
//   views: 23,
//   content: `이번 주 개발 1팀 주간 회의 주요 내용을 공유드립니다.

// - 신규 커뮤니티 기능 API 스펙 확정
// - 파일 업로드/다운로드 예외 처리 보완
// - 다음 주 배포 일정: 7월 10일(목) 오후 4시 예정

// 추가 의견이나 질문은 댓글로 남겨주세요.`,
// }
{
  id: 201,
  title: '개발 2팀 주간 회의록 공유',
  author: '개발2팀',
  createdAt: '2025-07-03',
  views: 223,
  content: `이번 주 개발 2팀 주간 회의 주요 내용을 공유드립니다.

- 신규 커뮤니티 기능 API 스펙 확정
- 파일 업로드/다운로드 예외 처리 보완
- 다음 주 배포 일정: 7월 10일(목) 오후 4시 예정

추가 의견이나 질문은 댓글로 남겨주세요22.`,
}
;

const dummyComments = [
  {
    id: 1,
    author: '황인수',
    createdAt: '2025-07-03 14:12',
    content: '회의록 정리 감사합니다. 파일 업로드 쪽 검토 후 코멘트 추가하겠습니다.',
  },
  {
    id: 2,
    author: '김개발',
    createdAt: '2025-07-03 15:40',
    content: '배포 일정 관련해서 QA 일정도 공유 부탁드립니다.',
  },
];

export default function BoardDetail() {


  return (
    <>
      <div className="page">
        <Banner />

        {/* 본문 레이아웃 */}
        <main className="board-detail-layout">
          {/* 게시글 내용 */}
          <section className="card board-detail-card">
            <header className="board-detail-header">
              <h1 className="board-detail-title">{dummyPost.title}</h1>
              <div className="board-detail-meta">
                <span className="meta-author">{dummyPost.author}</span>
                <span className="meta-dot">·</span>
                <span className="meta-date">{dummyPost.createdAt}</span>
                <span className="meta-dot">·</span>
                <span className="meta-views">조회 {dummyPost.views}</span>
              </div>
            </header>

            <article className="board-detail-body">
              {dummyPost.content.split('\n').map((line, idx) => (
                <p key={idx}>
                  {line}
                </p>
              ))}
            </article>

            <div className="board-detail-actions">
              <button
                className="btn-outline small"
                onClick={() => navigate(-1)}
              >
                ← 목록으로
              </button>
              <div className="board-detail-actions-right">
                <button className="btn-outline small">수정</button>
                <button className="btn-outline small danger">삭제</button>
              </div>
            </div>
          </section>

          {/* 댓글 영역 */}
          <section className="card comment-section">
            <h2 className="comment-section-title">
              댓글
              <span className="comment-count">{dummyComments.length}</span>
            </h2>

            {/* 댓글 입력 */}
            <div className="comment-input-wrapper">
              <textarea
                className="comment-textarea"
                placeholder="댓글을 입력하세요."
                rows={3}
              />
              <div className="comment-input-footer">
                <span className="comment-help-text">
                  사내 커뮤니티 가이드를 준수해 주세요.
                </span>
                <button className="btn-primary small">댓글 등록</button>
              </div>
            </div>

            {/* 댓글 리스트 */}
            <ul className="comment-list">
              {dummyComments.map((c) => (
                <li key={c.id} className="comment-item">
                  <div className="comment-header">
                    <span className="comment-author">{c.author}</span>
                    <span className="comment-date">{c.createdAt}</span>
                  </div>
                  <p className="comment-content">{c.content}</p>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}