// src/pages/user/file/FileListPage.jsx  (폴더는 원하는 대로)
import { useNavigate } from 'react-router-dom';
import '../../../App.css'; // 경로는 구조에 맞게 수정
import Banner from '../../../components/banner.jsx';

const dummyFiles = [
  {
    id: 1,
    title: '[양식] 휴가 신청서_v3.docx',
    author: '황인수',
    createdAt: '2025-07-03',
    downloadCnt: 45,
  },
  {
    id: 2,
    title: '2025_Q2_매출보고서.pdf',
    author: '영업기획팀',
    createdAt: '2025-07-02',
    downloadCnt: 30,
  },
  {
    id: 3,
    title: '보안교육_안내자료.pptx',
    author: 'IT보안팀',
    createdAt: '2025-07-01',
    downloadCnt: 22,
  },
  {
    id: 4,
    title: '사내 공지 템플릿.pptx',
    author: '운영팀',
    createdAt: '2025-06-28',
    downloadCnt: 15,
  },
];

export default function FileList() {
  // 최신 업로드 순
  const sortedFiles = [...dummyFiles].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  return (
    <div className="page">
      {/* 상단 배너 */}
      <Banner />

      {/* 파일 리스트 영역 */}
      <main className="file-layout">
        <section className="card file-section">
          <div className="file-section-header">
            <h1 className="file-section-title">파일함</h1>
            <button className="btn-primary file-upload-btn">
              📁 새 파일 업로드
            </button>
          </div>

          <table className="file-table">
            <thead>
              <tr>
                <th style={{ width: '68%' }}>파일 제목</th>
                <th style={{ width: '12%' }}>작성자</th>
                <th style={{ width: '12%' }}>업로드 일자</th>
                <th style={{ width: '8%' }}>다운로드</th>
              </tr>
            </thead>
            <tbody>
              {sortedFiles.length === 0 ? (
                <tr>
                  <td colSpan={4} className="file-empty">
                    업로드된 파일이 없습니다.
                  </td>
                </tr>
              ) : (
                sortedFiles.map((file) => (
                  <tr key={file.id}>
                    <td className="file-title-cell">{file.title}</td>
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
