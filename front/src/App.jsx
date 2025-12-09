import { Route, Routes } from 'react-router-dom';
import './App.css';
import Dashboard from './pages/user/Dashboard';
import BoardList from './pages/user/board/BoardList';
import FileList from './pages/user/board/FileList';
import BoardDetail from './pages/user/board/BoardDetail';
import BoardWrite from './pages/user/board/BoardWrite';
import Login from './pages/user/login/Login';
import Join from './pages/user/login/Join';
import MyPage from './pages/user/login/MyPage';
import Search from './pages/user/search/Search';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/board/list" element={<BoardList />} />
      <Route path="/file/list" element={<FileList />} />
      <Route path="/board/detail/:postId" element={<BoardDetail />} />
      <Route path="/board/write" element={<BoardWrite />} />
      <Route path="/board/edit/:postId" element={<BoardWrite />} />
      <Route path="/search" element={<Search />} />

      <Route path="/login" element={<Login />} />
      <Route path="/join" element={<Join />} />
      <Route path="/mypage" element={<MyPage />} />
    </Routes>
  );
}

export default App;
