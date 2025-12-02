// src/pages/user/file/FileListPage.jsx  (폴더는 원하는 대로)
import { useNavigate } from 'react-router-dom';
import '../../../App.css'; // 경로는 구조에 맞게 수정
import Banner from '../../../components/Banner.jsx';
import { useEffect, useState } from 'react';

export default function FileList() {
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
        setFileList(data.fileList)
      } catch (e) {
        console.erre('파일 목록 조회 실패 : ', e);
      
      }
    }
  })

  return (
    <div className="page">
      <Banner />

      <main className='file-list'>
        <section className='card file-section'>
          <div className='file-section-header'>
            <h1 className='file-section-title'>파일함</h1>
            <button className='btn-primary file-upload-btn'>
              새 파일 업로드
            </button>
          </div>

          <table className='file-table'>
            <thead>
              <tr>
                <th style={{ width: '68%' }}>파일 제목</th>
                <th style={{ width: '12%' }}>작성자</th>
                <th style={{ width: '12%' }}>업로드 일자</th>
                <th style={{ width: '8%' }}>다운로드</th>
              </tr>
            </thead>
            <tbody>
              {dummyFile.length === 0 ? (
                <tr>
                  <td colSpan={4} className='file-empty'>
                    업로드된 파일이 없습니다
                  </td>
                </tr>
              ) : (
                dummyFile.map((file) => (
                  <tr key={file.id}>
                    <td className='file-title-cell'>{file.title}</td>
                    <td>{file.author}</td>
                    <td>{file.createdAt}</td>
                    <td>{file.downloadCnt}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
