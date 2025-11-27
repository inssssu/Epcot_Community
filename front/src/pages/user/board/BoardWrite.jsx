import { useState } from 'react';
import '../../../App.css';
import Banner from '../../../components/Banner.jsx';
import { useNavigate } from 'react-router-dom';
import api from '../../../api/client.js';

export default function FileList() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length === 0) return;

    setFiles((prev) => {
      const existingKeys = new Set(
        prev.map(f => `${f.name}_${f.size}_${f.lastModified}`)
      );

      const next = [...prev];

      selectedFiles.forEach(file => {
        const key = `${file.name}_${file.size}_${file.lastModified}`;
        if (!existingKeys.has(key)) {
          existingKeys.add(key);
          next.push(file);
        }
      });

      return next;
    })

    e.target.value = '';
  };

  const handleRemoveFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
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

      files.forEach((file) => {
        formData.append('files', file);
      })

      const res = await api.post('/api/board/write', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });

      console.log('게시글 + 파일 업로드 성공 : ', res.data);
      alert('게시글이 등록되었습니다');
      navigate('/board/list');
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

                  <span className="file-upload-selected">
                    {files.length === 0 ? (
                      <span className='file-upload-placeholder'>
                        선택된 파일이 없습니다
                      </span>
                    ) : (
                      files.map((f, idx) => (
                        <div className='file-chip' key={idx}>
                          <span className='file-chip-icon'>@</span>
                          <span className='file-chip-name' title={f.name}>
                            {f.name}
                          </span>
                          <button
                            type='button'
                            className='file-chip-remove'
                            onClick={() => handleRemoveFile(idx)}
                          >
                            x
                          </button>
                        </div>
                      ))
                    )}
                  </span>
                </div>

                <label className="file-upload-button">
                  파일 선택
                  <input
                    type="file"
                    className="file-input-hidden"
                    multiple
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

