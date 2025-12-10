// src/pages/user/MyPage.jsx
import { useNavigate } from 'react-router-dom';
import Banner from '../../../components/Banner.jsx';
import '../../../App.css';
import api from '../../../api/client.js';
import { useEffect, useState } from 'react';

function formatDate(value) {
  if (!value) return '';
  return value.toString().slice(0, 10);
};

export default function MyPage() {
  const navigate = useNavigate();

  const goMain = () => navigate('/');
  const goBoardList = () => navigate('/board/list');
  const goFileBox = () => navigate('/file/list');
  const goMyPage = () => navigate('/mypage');

  const [myPostList, setMyPostList] = useState([]);
  const [currentUser, setCurrentUser] = useState('');
  const [myComment, setMyComment] = useState([]);

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    loginId: '',
    name: '',
    phone: '',
    password: '',
    passwordCheck: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleBoardClick = (id) => {
    navigate(`/board/detail/${id}`);
  };

  useEffect(() => {
    const userInfo = localStorage.getItem("currentUser");
    if (!userInfo) {
      setCurrentUser(null);
      return;
    }

    try {
      const user = JSON.parse(userInfo);
      setCurrentUser(user);
      console.log("currentUser : ", user);

      setForm((prev) => ({
        ...prev,
        loginId: user.loginId,
        name: user.name,
        phone: user.phone || '',
        password: '',
        passwordCheck: '',
      }))
    } catch (e) {
      console.error("currentUser 파싱 실패 : ", e);
      setCurrentUser(null);
    }
  }, []);

  useEffect(() => {
    const fetchMyPostList = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await api.get('/api/mypage/posts');

        const data = res.data || {};
        setMyPostList(data.myPostList || []);
        console.log(res.data);
      } catch (e) {
        console.error('게시글 목록 조회 실패 : ', e);
        setError('게시글 목록 조회 중 오류가 발생했습니다');
      } finally {
        setLoading(false);
      }
    }

    fetchMyPostList();
  }, []);

  const handleCancelEdit = () => {
    if (!currentUser) return;

    setForm({
      loginId: currentUser.loginId,
      name: currentUser.name,
      phone: currentUser.phone || '',
      password: '',
      passwordCheck: '',
    });

    setEditMode(false);
  };

  const handleSaveEdit = async () => {
    if (form.password !== form.passwordCheck) {
      alert('비밀번호를 확인해 주세요');
      return;
    }

    try {
      const notChange = {
        password: form.password || null,
        phone: form.phone,
      };

      const res = await api.put('/api/mypage/profile', notChange);

      const updated = res.data || {};
      const newUser = {
        ...(currentUser || {}),
        phone: updated.phone ?? notChange.phone,
      };

      setCurrentUser(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));

      alert('프로필이 수정되었습니다');
      setEditMode(false);
      setForm((prev) => ({
        ...prev,
        password: '',
        passwordCheck: '',
      }));
    } catch (e) {
      console.error('프로필 수정 실패 : ', e);
      alert('프로필 수정 중 오류가 발생했습니다');
    }
  }


  return (
    <div className="page">
      {/* 상단 배너 */}
      <Banner />
      {/* 본문 */}
      <main className="mypage-layout">
        {/* 프로필 카드 */}
        <section className="card mypage-profile-card">
          <div className="mypage-profile-header">
            <div className="mypage-avatar-big" />
            <div>
              <div className="mypage-name">
                {currentUser ? currentUser.name : '로그인이 필요합니다'}
              </div>
              <div className="mypage-position">
                {currentUser ? (currentUser.role || '사원') : ''}
              </div>
            </div>
          </div>

          <div className="mypage-profile-body">
            {
              editMode ? (
                <>
                  <div className='mypage-info-row'>
                    <span className='mypage-info-label'>아이디</span>
                    <input
                      type="text"
                      className='mypage-input'
                      value={form.loginId}
                      disabled
                    />
                  </div>

                  <div className='mypage-info-row'>
                    <span className='mypage-info-label'>새 비밀번호</span>
                    <input
                      type="password"
                      className='mypage-input'
                      value={form.password}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          password: e.target.value,
                        }))
                      }
                      placeholder='변경하지 않으려면 비워두세요'
                    />
                  </div>

                  <div className='mypage-info-row'>
                    <span className='mypage-info-label'>비밀번호 확인</span>
                    <input
                      type="password"
                      className='mypage-input'
                      value={form.passwordCheck}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          passwordCheck: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className='mypage-info-row'>
                    <span className='mypage-info-label'>연락처</span>
                    <input
                      type="text"
                      className='mypage-input'
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className='mypage-info-row'>
                    <span className='muypage-info-label'>입사일</span>
                    <span className='mypage-info-value'>
                      {currentUser ? currentUser.createdAt : ''}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className='mypage-info-row'>
                    <span className='mypage-info-label'>아이디</span>
                    <span className='mypage-info-value'>
                      {currentUser ? currentUser.loginId : ''}
                    </span>
                  </div>
                  <div className='mypage-info-row'>
                    <span className='mypage-info-label'>이름</span>
                    <span className='mypage-info-value'>
                      {currentUser ? currentUser.name : ''}
                    </span>
                  </div>
                  <div className='mypage-info-row'>
                    <span className='mypage-info-label'>연락처</span>
                    <span className='mypage-info-value'>
                      {currentUser ? currentUser.phone : ''}
                    </span>
                  </div>
                  <div className='mypage-info-row'>
                    <span className='mypage-info-label'>입사일</span>
                    <span className='mypage-info-value'>
                      {currentUser ? formatDate(currentUser.createdAt) : ''}
                    </span>
                  </div>
                </>
              )
            }
          </div>

          <div className="mypage-stat-row">
            <div className="mypage-stat-item">
              <span className="mypage-stat-label">작성한 게시글</span>
              <span className="mypage-stat-value">
                {myPostList.length}
              </span>
            </div>
            <div className="mypage-stat-item">
              <span className="mypage-stat-label">작성한 댓글</span>
              <span className="mypage-stat-value">
                0
              </span>
            </div>
          </div>

          <div className="mypage-profile-footer">
            {editMode ? (
              <>
                <button
                  className='btn-outline small'
                  type='button'
                  onClick={handleCancelEdit}
                >
                  취소
                </button>
                <button 
                  className='btn-primary small'
                  type='button'
                  onClick={handleSaveEdit}
                >
                  저장
                </button>
              </>
            ) : (
              <button 
                className='btn-outline small'
                type='button'
                onClick={() => setEditMode(true)}
              >
                프로필 수정
              </button>
            )}
          </div>
        </section>

        {/* 내가 쓴 게시글 리스트 */}
        <section className="card mypage-board-card">
          <div className="mypage-board-header">
            <h1 className="mypage-board-title">내가 작성한 게시글</h1>
            <button
              className="bottom-card-link mypage-board-more"
              type="button"
              onClick={() => goBoardList()}
            >
              전체 보기
            </button>
          </div>
          {loading ? (
            <div className='mypage-board-empty'>게시글을 불러오는 중입니다.</div>
          ) : error ? (
            <div className='mypage-board-empty'>{error}</div>
          ) : (
            <ul className='mypage-board-list'>
              {myPostList.length === 0 ? (
                <li className='mypage-board-empty'>
                  작성한 게시글이 없습니다.
                </li>
              ) : (
                myPostList.map((b) => (
                  <li
                    key={b.id}
                    className='mypage-board-item'
                    onClick={() => handleBoardClick(b.id)}
                  >
                    <div className='mypage-board-item-title'>{b.title}</div>
                    <div className='mypage-board-item-meta'>
                      {formatDate(b.createdAt)}
                    </div>
                  </li>
                ))
              )}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
