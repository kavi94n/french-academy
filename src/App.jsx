import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollManager from './components/ScrollManager';
import CourseDetail from './pages/CourseDetail';
import Courses from './pages/Courses';
import Dashboard from './pages/Dashboard';
import ForgotPassword from './pages/ForgotPassword';
import Home from './pages/Home';
import Lesson from './pages/Lesson';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import ResetPassword from './pages/ResetPassword';
import Signup from './pages/Signup';
import Tutor from './pages/Tutor';
import './App.css';

function App() {
  return (
    <>
      <ScrollManager />
      <Header />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Courses (public) */}
          <Route path="/cours" element={<Courses />} />
          <Route path="/cours/:niveau" element={<CourseDetail />} />
          <Route path="/cours/:niveau/:lessonId" element={<Lesson />} />

          {/* Auth */}
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Signup />} />
          <Route path="/mot-de-passe-oublie" element={<ForgotPassword />} />
          <Route path="/nouveau-mot-de-passe" element={<ResetPassword />} />

          {/* Signed-in only */}
          <Route
            path="/tableau-de-bord"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tuteur"
            element={
              <ProtectedRoute>
                <Tutor />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
