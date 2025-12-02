// src/pages/user/file/FileListPage.jsx  (폴더는 원하는 대로)
import { useNavigate } from 'react-router-dom';
import '../../../App.css'; // 경로는 구조에 맞게 수정
import Banner from '../../../components/Banner.jsx';
import { useEffect, useState } from 'react';
import api from '../../../api/client.js';

function formatDate(value) {
  if (!value) return '';
  const s = value.toString();
  return s.slice(0, 10);
}

export default function FileList() {
  const navigate = useNavigate();

  const [filePage, setFilePage] = useState(1);
  const [fileList, setFileList] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFileList = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await api.get('/api/file/list');

        const data = res.data || {};
        setFileList(data.fileList || []);
        console.log(res.data);
      } catch (e) {
        console.error('파일 목록 조회 실패 : ', e);
        setError('파일 목록을 가져오는 중 오류가 발생했습니다');
      } finally {
        setLoading(false);
      }
    };

    fetchFileList();
  }, []);

  const handleUploadClick = () => {

    navigate('/board/write');
  }

  return (
    <div className="page">
      <Banner />

      <main className='file-list'>
        <section className='card file-section'>
          <div className='file-section-header'>
            <h1 className='file-section-title'>파일함</h1>
            <button
              className='btn-primary file-upload-btn'
              onClick={handleUploadClick}
            >
              새 파일 업로드
            </button>
          </div>

          {loading ? (
            <div className='file-loading'>파일 목록을 불러오는 중입니다</div>
          ) : error ? (
            <div className='file-error'>{error}</div>
          ) : (

            <table className='file-table'>
              <thead>
                <tr>
                  <th style={{ width: '68%' }}>파일 제목</th>
                  <th style={{ width: '12%' }}>작성자</th>
                  <th style={{ width: '12%' }}>업로드 일자</th>
                  <th style={{ width: '8%', textAlign: 'center' }}>다운로드</th>
                </tr>
              </thead>
              <tbody>
                {fileList.length === 0 ? (
                  <tr>
                    <td colSpan={4} className='file-empty'>
                      업로드된 파일이 없습니다
                    </td>
                  </tr>
                ) : (
                  fileList.map((row) => {
                    const files = row.files || [];

                    const totalDownloads = files.reduce(
                      (sum, f) => sum + (f.downloadCount || 0),
                      0
                    );

                    return (
                      <tr key={row.postId}>
                        <td className='file-title-cell'>
                          {files.map((file, idx) => (
                            <a
                              key={file.fileId}
                              className='file-download-link'
                              href={`http://localhost:8080/api/file/list/${file.fileId}`}
                            >
                              {file.fileName}
                              {idx < files.length - 1 && (
                                <span className='file-separator'><br/><br/></span>
                              )}
                            </a>
                          ))}
                        </td>
                        <td>{row.author}</td>
                        <td>{formatDate(row.createdAt)}</td>
                        <td style={{ textAlign: 'center'}}>{totalDownloads}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}
