import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'
import ExamDetails from './pages/ExamDetails';
import TakeExam from './pages/TakeExam';
import ResultPage from './pages/ResultPage';
import AuthPage from './pages/AuthPage';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import ChangePasswordPage  from './pages/ChangePasswordPage'
import LoginPage from './pages/LoginPage';
import ExamCodePage from './pages/ExamCodePage';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
      <Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/auth" element={<AuthPage />} />

  <Route path="/login" element={<LoginPage />} />
  <Route path="/update" element={<ChangePasswordPage />} />
<Route path='/examcode' element={<ExamCodePage />} />
  <Route path="/home" element={<HomePage />} />
  <Route path="/exam/:id" element={<ExamDetails />} />
  <Route path="/exam/:id/take" element={<TakeExam />} />
  <Route path="/exam/:id/result" element={<ResultPage />} />
</Routes>
      </div>
    </Router>
  );
}

export default App;