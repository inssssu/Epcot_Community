import { useState } from 'react';
import '../../../App.css';
import Banner from '../../../components/Banner.jsx';
import { useNavigate } from 'react-router-dom';
import api from '../../../api/client.js';

export default function FileList() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('');
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    setFileName(selected ? selected.name : '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('제목을 입력해 주세요');
      return;
    }

    try {
      const formData = new FormData()
      formData.append('title', title);
      formData.append('content', content);

      if (file) {
        formData.append('file', file);
      }

      const res = await api.post('/api/board/write', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });

      console.log('게시글 + 파일 업로드 성공 : ', res.data);
      alert('게시글이 등록되었습니다');
      navigate('/boardList');
    } catch (e) {
      console.error('게시글 + 파일 업로드 실패 : ', e);
      alert('게시글 등록 중 오류가 발생했습니다.');
    }
  };

  return (
    <div className="page">
      <Banner />

      <main className="board-write-layout">
        <section className="card board-write-card">
          <form className="board-write-form" onSubmit={handleSubmit}>
            {/* 제목 */}
            <div className="board-write-field">

              <input
                id="title"
                type="text"
                className="board-input-title"
                placeholder="제목을 입력하세요."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* 내용 */}
            <div className="board-write-field">

              <textarea
                id="content"
                className="board-input-content"
                placeholder="내용을 입력하세요."
                rows={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            {/* 파일 업로드 영역 */}
            <div className="board-write-file-row">
              <div className="file-upload-box">
                <div className="file-upload-info">
                  <span className="file-upload-label">첨부 파일</span>
                  <span className="file-upload-name">
                    {fileName || '선택된 파일이 없습니다.'}
                  </span>
                </div>

                <label className="file-upload-button">
                  파일 선택
                  <input
                    type="file"
                    className="file-input-hidden"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
              <span className="file-help-text">
                최대 10MB, docx / pptx / pdf / xlsx / 이미지 파일 업로드 가능
              </span>
            </div>

            {/* 버튼 영역 */}
            <div className="board-write-actions">
              <button
                type="button"
                className="btn-outline small"
                onClick={() => navigate(-1)}
              >
                취소
              </button>
              <button type="submit" className="btn-primary">
                작성 완료
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

