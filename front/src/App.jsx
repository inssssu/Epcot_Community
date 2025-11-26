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

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/board/list" element={<BoardList />} />
      <Route path="/file/list" element={<FileList />} />
      <Route path="/board/detail/:id" element={<BoardDetail />} />
      <Route path="/boardWrite" element={<BoardWrite />} />

      <Route path="/login" element={<Login />} />
      <Route path="/join" element={<Join />} />
      <Route path="/myPage" element={<MyPage />} />
    </Routes>
  );
}

export default App;
