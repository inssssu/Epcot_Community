

import { useNavigate, useParams } from 'react-router-dom';
import '../../../App.css';
import Banner from '../../../components/Banner.jsx';
import { useEffect, useState } from 'react';
import api from '../../../api/client.js';


function formatDateTime(value) {
  if (!value) return '';
  const s = value.toString();
  return s.replace('T', ' ').slice(0, 16);
};

export default function BoardDetail() {

  const { postId } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await api.get(`/api/board/${postId}`);
        setPost(res.data);
      } catch (e) {
        console.error('게시글 상세 조회 실패 : ', e);
        setError('게시글을 불러오는 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [postId]);

  const goBack = () => navigate('board/list');

  if (loading) {
    return (
      <div className='page'>
        <Banner />
        <main className='board-detail-layout'>
          <section className='card board-detail-card'>
            <div className='board-loading'>게시글을 불러오는 중입니다 !</div>
          </section>
        </main>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className='page'>
        <Banner />
        <main className='board-detail-layout'>
          <section className='card board-detail-card'>
            <div className='board-error'>{error || '게시글을 찾을 수 없습니다'}</div>
            <div className='board-detail-actions'>
              <button className='btn-outline small'>목록으로</button>
            </div>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className='page'>
      <Banner />

      <main className='board-detail-layout'>
        <section className='card board-detail-card'>
          <header className='board-detail-header'>
            <h1 className='board-detail-title'>{post.title}</h1>

            <div className='board-detail-meta'>
              <span className='meta-item'>
                작성자&nbsp; <strong>{post.author}</strong>
              </span>
              <span className='meta-separator'>·</span>
              <span className='meta-item'>
                작성일&nbsp; {formatDateTime(post.createdAt)}
              </span>
              <span className='meta-separator'>·</span>
              <span className='meta-item'>
                조회수&nbsp; {post.viewCount}
              </span>
            </div>
          </header>

          <div className='board-detail-content'>
            <button className='btn-outline small' onClick={goBack}>
              목록으로
            </button>
            {/* 수정 삭제 버튼위치 */}
          </div>
        </section>

        {/* 댓글 영역 */}
        <section className='card comment-sectino'>
          <h2 className='comment-section-title'>댓글</h2>
          <div className='comment-empty'>아직 댓글이 없습니다</div>
        </section>
      </main>
    </div>
  );
}