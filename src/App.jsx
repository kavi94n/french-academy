import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import BetaBanner from './components/BetaBanner';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollManager from './components/ScrollManager';
import { useEasyReading } from './hooks/useEasyReading';
import { isBetaMode } from './lib/beta';
import Home from './pages/Home';

// Pages loaded on demand (each one is a separate file in the build); the home page stays immediate.
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const Culture = lazy(() => import('./pages/Culture'));
const Conjugation = lazy(() => import('./pages/Conjugation'));
const Courses = lazy(() => import('./pages/Courses'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Lesson = lazy(() => import('./pages/Lesson'));
const Help = lazy(() => import('./pages/Help'));
const ListeningLab = lazy(() => import('./pages/ListeningLab'));
const Lexique = lazy(() => import('./pages/Lexique'));
const Login = lazy(() => import('./pages/Login'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Placement = lazy(() => import('./pages/Placement'));
const Profile = lazy(() => import('./pages/Profile'));
const Proofread = lazy(() => import('./pages/Proofread'));
const RealLife = lazy(() => import('./pages/RealLife'));
const MyWords = lazy(() => import('./pages/MyWords'));
const Stories = lazy(() => import('./pages/Stories'));
const Subscription = lazy(() => import('./pages/Subscription'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const LegalNotice = lazy(() => import('./pages/LegalNotice'));
const MockExam = lazy(() => import('./pages/MockExam'));
const VoiceCheck = lazy(() => import('./pages/VoiceCheck'));
const StageTest = lazy(() => import('./pages/StageTest'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const Review = lazy(() => import('./pages/Review'));
const ReviewNotebook = lazy(() => import('./pages/ReviewNotebook'));
const Signup = lazy(() => import('./pages/Signup'));
const Skills = lazy(() => import('./pages/Skills'));
const SkillUnit = lazy(() => import('./pages/SkillUnit'));
const Phrases = lazy(() => import('./pages/Phrases'));
const PhraseSeries = lazy(() => import('./pages/PhraseSeries'));
const Vocabulary = lazy(() => import('./pages/Vocabulary'));
const VocabCategory = lazy(() => import('./pages/VocabCategory'));
const Tutor = lazy(() => import('./pages/Tutor'));
import './App.css';

function App() {
  const easyReading = useEasyReading(); // mode « je lis difficilement » (texte aéré, voir App.css)
  return (
    <>
      <ScrollManager />
      <BetaBanner />
      <Header />

      <main className="main-content" data-easy-reading={easyReading ? 'on' : undefined}>
        <Suspense fallback={<p className="page-loading">ஏற்றுகிறது...</p>}>
        <Routes>
          {/* Bêta publique : le lien partagé mène directement aux leçons. */}
          <Route path="/" element={isBetaMode() ? <Navigate to="/cours" replace /> : <Home />} />

          {/* Courses (public) */}
          <Route path="/cours" element={<Courses />} />
          <Route path="/voix" element={<VoiceCheck />} />
          <Route path="/cours/:niveau" element={<CourseDetail />} />
          <Route path="/cours/:niveau/etape/:etape" element={<StageTest />} />
          <Route path="/cours/:niveau/evaluation" element={<StageTest />} />
          <Route path="/cours/:niveau/competences" element={<Skills />} />
          <Route path="/cours/:niveau/mots" element={<Lexique />} />
          <Route path="/cours/:niveau/examen-blanc/:examId" element={<MockExam />} />
          <Route path="/cours/:niveau/competences/:skill/:unitId" element={<SkillUnit />} />
          <Route path="/cours/:niveau/phrases" element={<Phrases />} />
          <Route path="/cours/:niveau/phrases/:serie" element={<PhraseSeries />} />
          <Route path="/cours/:niveau/vocabulaire" element={<Vocabulary />} />
          <Route path="/cours/:niveau/vocabulaire/:categorie" element={<VocabCategory />} />
          <Route path="/cours/:niveau/:lessonId" element={<Lesson />} />
          <Route path="/aide" element={<Help />} />
          <Route path="/conjugaison" element={<Conjugation />} />
          <Route path="/test-niveau" element={<Placement />} />
          <Route path="/histoires" element={<Stories />} />
          <Route path="/histoires/:storyId" element={<Stories />} />
          <Route path="/atelier-ecoute" element={<ListeningLab />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/culture/:topicId" element={<Culture />} />
          <Route path="/vie-reelle" element={<RealLife />} />
          <Route path="/vie-reelle/:scenarioId" element={<RealLife />} />
          <Route path="/mes-mots" element={<MyWords />} />
          {/* Relecture du contenu : seulement avec « npm run dev », jamais dans la version publiée. */}
          {import.meta.env.DEV && <Route path="/relecture" element={<Proofread />} />}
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
              <ProtectedRoute guestAllowed>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/revision"
            element={
              <ProtectedRoute>
                <Review />
              </ProtectedRoute>
            }
          />
          <Route
            path="/carnet"
            element={
              <ProtectedRoute>
                <ReviewNotebook />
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
      <BottomNav />
    </>
  );
}

export default App;
