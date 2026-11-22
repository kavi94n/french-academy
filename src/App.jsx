import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';

// Pages loaded on demand (each one is a separate file in the build); the home page stays immediate.
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const Courses = lazy(() => import('./pages/Courses'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Lesson = lazy(() => import('./pages/Lesson'));
const Login = lazy(() => import('./pages/Login'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Profile = lazy(() => import('./pages/Profile'));
const Subscription = lazy(() => import('./pages/Subscription'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const LegalNotice = lazy(() => import('./pages/LegalNotice'));
const StageTest = lazy(() => import('./pages/StageTest'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const Signup = lazy(() => import('./pages/Signup'));
const Tutor = lazy(() => import('./pages/Tutor'));
import './App.css';

function App() {
  return (
    <>
      <ScrollManager />
      <Header />

      <main className="main-content">
        <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Courses (public) */}
          <Route path="/cours" element={<Courses />} />
          <Route path="/cours/:niveau" element={<CourseDetail />} />
          <Route path="/cours/:niveau/etape/:etape" element={<StageTest />} />
          <Route path="/cours/:niveau/evaluation" element={<StageTest />} />
          <Route path="/cours/:niveau/:lessonId" element={<Lesson />} />
          <Route path="/abonnement" element={<Subscription />} />
          <Route path="/confidentialite" element={<Privacy />} />
          <Route path="/conditions" element={<Terms />} />
          <Route path="/mentions-legales" element={<LegalNotice />} />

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

          <Route
            path="/profil"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default App;
