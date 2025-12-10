

import { data, useNavigate, useParams } from 'react-router-dom';
import '../../../App.css';
import Banner from '../../../components/Banner.jsx';
import { useEffect, useState } from 'react';
import api from '../../../api/client.js';


function formatDateTime(value) {
  if (!value) return '';
  const s = value.toString();
  return s.replace('T', ' ').slice(0, 16);
};

function formatFileSize(size) {
  if (!size && size !== 0) return '';
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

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

        const res = await api.get(`/api/board/detail/${postId}`);
        setPost(res.data);
        console.log(res.data);
      } catch (e) {
        console.error('게시글 상세 조회 실패 : ', e);
        setError('게시글을 불러오는 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [postId]);

  const goBack = () => navigate('/board/list');

  // 수정 버튼
  const handleEdit = () => {
    navigate(`/board/edit/${postId}`);
  }

  // 삭제 버튼
  const handleDelete = async () => {
    const ok = window.confirm('이 게시글을 삭제하시겠습니까?');
    if (!ok) return;

    try {
      await api.delete(`/api/board/${postId}`);
      alert('게시글이 삭제되었습니다');
      navigate('/board/list');
    } catch (e) {
      console.error('게시글 삭제 실패 : ', e);
      alert('게시글 삭제 중 오류가 발생했습니다');
    }
  };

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
  };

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
  };

  const isOwner = post.owner === true;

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

          {/* 본문 내용 */}
          <div className='board-detail-content'>
            {post.content && post.content.split('\n').map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>

          {/* 첨부파일 여러 개 */}
          {post.files && post.files.length > 0 && (
            <div className='board-detail-attachments'>
              <span className='file-label'>첨부파일</span>
              <ul className='file-list'>
                {post.files.map(file => (
                  <li key={file.fileId}>
                    <a 
                      className='file-download-link'  
                      href={`http://localhost:8080/api/board/file/${file.fileId}`}
                    >
                      {file.fileName}
                      {file.fileSize != null && (
                        <span className='file-size'>
                          {''}({formatFileSize(file.fileSize)})
                        </span> 
                      )}
                    </a>
                    {/* {file.downloadCount != null && (
                      <span className='file-download-count'>
                        {' '} · 다운로드 {file.downloadCount}회
                      </span>
                    )} */}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className='board-detail-actions'>
            <button className='btn-outline small' onClick={goBack}>
              목록으로
            </button>
            
            {isOwner && (
              <div className='board-detail-actions-right'>
                <button
                  type='button'
                  className='btn-outline small btn-edit'
                  onClick={handleEdit}
                >
                  수정
                </button>
                <button
                  type='button'
                  className='btn-danger small'
                  onClick={handleDelete}
                >  
                  삭제
                </button>
              </div>
            )}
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