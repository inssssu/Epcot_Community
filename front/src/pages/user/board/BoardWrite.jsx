import { useEffect, useState } from 'react';
import '../../../App.css';
import Banner from '../../../components/Banner.jsx';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../../api/client.js';

export default function BoardWrite() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const isEdit = !!postId;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const [files, setFiles] = useState([]);
  const [existingFiles, setExistingFiles] = useState([]);
  const [deletedFileIds, setDeledtedFileIds] = useState([]);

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

  const handleRemoveNewFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // 기존 첨부파일 삭제. ID 를 deletedFileIds 에 기록
  const handleRemoveExistingFile = (fileId) => {
    setExistingFiles((prev) => prev.filter((f) => f.fileId !== fileId));
    setDeledtedFileIds((prev) => prev.includes(fileId) ? prev : [...prev, fileId]);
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

      // 새로 추가할 파일들
      files.forEach((file) => {
        formData.append('files', file);
      })
      
      // 삭제할 기존 파일 ID들
      deletedFileIds.forEach((id) => {
        formData.append('deleteFileIds', id);
      });

      if (isEdit) {
        // 수정 요청
        await api.put(`/api/board/${postId}`, formData, {
          headers: { 'Comtent-Type': 'multipart/form-data'},
        });
        alert('게시글이 수정되었습니다');
 
      } else {
        // 신규 작성
        await api.post('/api/board/write', formData, {
          headers: { 'Content-Type': 'multipart/form-data'},
        });

        alert('게시글이 등록되었습니다');
      }
      navigate('/board/list');

    } catch (e) {
      console.error(isEdit ? '게시글 수정 실패 : ' : '게시글 등록 실패 : ', e);
      alert(isEdit ? '게시글 수정 중 오류가 발생했습니다' : '게시글 등록 중 오류가 발생했습니다');
    }
  };

  // 수정 모드일 때 기존 글 내용 가져오기
  useEffect(() => {
    if (!isEdit) return;

    const fetchPost = async () => {
      try {
        const res = await api.get(`/api/board/detail/${postId}`);
        const data = res.data;
        setTitle(data.title || '');
        setContent(data.content || '');
        setExistingFiles(data.files || []);
      } catch (e) {
        console.error('수정용 게시글 조회 실패 : ', e);
        alert('게시글 정보를 불러오지 못했습니다');
        navigate('/board/list');
      }
    }
    fetchPost();

  }, [isEdit, postId, navigate]);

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

                  <div className='file-upload-selected'>
                    {/* 기존 첨부파일 목록 */}
                    {existingFiles.length > 0 && (
                      <div className='file-existing-group'>
                        {existingFiles.map((f) => (
                          <div className='file-chip existing' key={f.fileId}>
                            <span className='file-chip-icon'>@</span>
                            <span
                              className='file-chip-name'
                              title={f.fileName}
                            >
                              {f.fileName}
                            </span>
                            <button
                              type='button'
                              className='file-chip-remove'
                              onClick={() => handleRemoveExistingFile(f.fileId)}
                            >
                              x
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 새로 추가할 파일 */}
                    {files.length > 0 && (
                      <div className='file-new-group'>
                        {files.map((f, idx) => (
                          <div className='file-chip' key={idx}>
                            <span className='file-chip-icon'>@</span>
                            <span
                              className='file-chip-name'
                              title={f.name}
                            >
                              {f.name}
                            </span>
                            <button 
                              type='button'
                              className='file-chip-remove'
                              onClick={() => handleRemoveNewFile(idx)}
                            >
                              x
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {existingFiles.length === 0 && files.length === 0 && (
                      <span className='file-upload-placeholder'>
                        선택된 파일이 없습니다.
                      </span>
                    )}
                  </div>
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
                onClick={() => navigate('/board/list')}
              >
                취소
              </button>
              <button type="submit" className="btn-primary">
                {isEdit ? '수정 완료' : '작성 완료'}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

