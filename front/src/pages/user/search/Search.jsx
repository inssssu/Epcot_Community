import React, { useMemo, useState } from 'react';
import '../../../App.css'; 
import Banner from '../../../components/Banner.jsx';
import { useNavigate } from 'react-router-dom';
import api from '../../../api/client.js';

function formatDate(value) {
  if (!value) return '';
  return value.toString().slice(0, 10);
}


function Search() {

  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [mode, setMode] = useState('all'); // all, post, file

  const [posts, setPosts] = useState([]);
  const [files, setFiles] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const trimmedKeyword = keyword.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    if (!trimmedKeyword) return [];
    if (mode === 'file') return [];

    return posts.filter((post) => 
      (post.title || '').toLowerCase().includes(trimmedKeyword)
    );
  }, [posts, trimmedKeyword, mode]);

  const filteredFiles = useMemo(() => {
    if (!trimmedKeyword) return [];
    if (mode === 'post') return [];

    return files.filter((file) => 
      (file.fileName || '').toLowerCase().includes(trimmedKeyword)
    );
  }, [files, trimmedKeyword, mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const q = keyword.trim();
    if (!q) {
      setPosts([]);
      setFiles([]);
      return;
    }

    try {
      const res = await api.get('/api/search', {
        params: { keyword: q },
      });

      setPosts(res.data.posts || []);
      setFiles(res.data.files || []);
    } catch (e) {
      console.error('검색 실패 : ', e);
      setError('검색 중 오류가 발생했습니다');
    } finally {
      setLoading(false)
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const goPostDetail = (postId) => {
    navigate(`/board/detail/${postId}`);
  };

  const goFileDownload = (fileId) => {
    window.location.href = `http://localhost:8080/api/file/list/${fileId}`;
  }

  return (
    <div className='page'>
      <Banner />

      <main className='search-layout'>
        <section className='card search-card'>
          <div className='search-header'>
            <div className='search-title-wrap'>
              <h1>문서 / 공지 검색</h1>
              <p className='search-subtitle'>
                게시글 제목이나 업로드된 파일명을 입력해 한번에 검색할 수 있습니다
              </p>
            </div>

            <div className='search-mode-toggle'>
              <button
                type='button'
                className={
                  mode === 'all'
                    ? 'search-chip search-chip-active'
                    : 'search-chip'
                }
                onClick={() => setMode('all')}
              >
                전체
              </button>
              <button
                type='button'
                className={
                  mode === 'post'
                    ? 'search-chip search-chip-active'
                    : 'search-chip'
                }
                onClick={() => setMode('post')}
              >
                게시글 제목
              </button>
              <button
                type='button'
                className={
                  mode === 'file'
                    ? 'search-chip search-chip-active'
                    : 'search-chip'
                }
                onClick={() => setMode('file')}
              >
                파일명
              </button>
            </div>
          </div>

          <form className='search-form' onSubmit={handleSubmit}>
            <div className='search-input-wrap'>
              <input
                type='text'
                className='search-input'
                placeholder='검색어를 입력하세요'
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            <button type='submit' className='btn-primary search-button'>
              검색
            </button>
          </form>

          <div className='search-result-summary'>
            <span>
              게시글&nbsp;
              <strong>{filteredPosts.length}</strong>건
            </span>
            <span className="meta-separator"> · </span>
            <span>
              파일&nbsp;
              <strong>{filteredFiles.length}</strong>건
            </span>
          </div>
        </section>

        <section className='search-result-grid'>
          <article className='card search-result-card'>
            <div className='bottom-ccard-header'>
              <h2 className='bottom-card-title'>게시글 결과</h2>
            </div>

            <table className='board-table'>
              <thead>
                <tr>
                  <th style={{ width: '55%' }}>제목</th>
                  <th style={{ width: '15%', textAlign: 'center' }}>작성자</th>
                  <th style={{ width: '20%', textAlign: 'center' }}>작성일</th>
                  <th style={{ width: '10%', textAlign: 'center' }}>조회수</th>
                </tr>
              </thead>
              <tbody>
                {!trimmedKeyword ? (
                  <tr>
                    <td colSpan={4} className='board-empty'>
                      검색어를 입력해 게시글을 찾아보세요
                    </td>
                  </tr>
                ) : filteredPosts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className='board-empty'>
                      조건에 맞는 게시글이 없습니다
                    </td>
                  </tr>
                ) : (
                  filteredPosts.map((post) => (
                    <tr
                      key={post.id}
                      className='board-row-clickable'
                      onClick={() => goPostDetail(post.id)}
                    >
                      <td className='board-title-cell'>
                        <span className='board-tiotle-text'>{post.title}</span>
                        {post.hasFiles && (
                          <span className='badge-notie badge-file'>
                            파일
                          </span>
                        )}
                      </td>
                      <td style={{ textAlign: 'center' }}>{post.author}</td>
                      <td style={{ textAlign: 'center' }}>
                        {formatDate(post.createdAt)}
                      </td>
                      <td style={{ textAlign: 'center' }}>{post.views}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </article>

          <article className='card search-result-card'>
            <div className='bottom-card-header'>
              <h2 className='bottom-card-title'>파일 결과</h2>
            </div>

            <table className='board-table'>
              <thead>
                <tr>
                  <th style={{ width: '45%' }}>파일명</th>
                  <th style={{ width: '25%' }}>게시글 제목</th>
                  <th style={{ width: '15%', textAlign: 'center' }}>작성자</th>
                  <th style={{ width: '15%', textAlign: 'center' }}>작성일</th>
                </tr>
              </thead>
              <tbody>
                {!trimmedKeyword ? (
                  <tr>
                    <td colSpan={4} className='board-empty'>
                      검색어를 입력해 파일을 찾아보세요
                    </td>
                  </tr>
                ) : filteredFiles.length === 0 ? (
                  <tr>
                    <td colSpan={4} className='board-empty'>
                      조건에 맞는 파일이 없습니다
                    </td>
                  </tr>
                ) : (
                  filteredFiles.map((file) => (
                    <tr
                      key={file.fileId}
                      className='board-row-clickable'
                      onClick={() => goFileDownload(file.fileId)}
                    >
                      <td className='board-title-cell'>
                        <span className='board-title-text'>
                          {file.fileName}
                        </span>
                      </td>
                      <td>{file.postTitle}</td>
                      <td style={{ textAlign: 'center' }}>{file.author}</td>
                      <td style={{ textAlign: 'center' }}>
                        {formatDate(file.uploadedAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </article>
        </section>
      </main>
    </div>
  );
}

export default Search;