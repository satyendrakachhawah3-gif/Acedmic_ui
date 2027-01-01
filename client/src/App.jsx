import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import SchoolEducationPage from './pages/SchoolEducationPage';
import HindiMediumPage from './pages/HindiMediumPage';
import EnglishMediumPage from './pages/EnglishMediumPage';
import EnglishCommunicationPage from './pages/EnglishCommunicationPage';
import TechnologyCoursesPage from './pages/TechnologyCoursesPage';
import DataEngineeringPage from './pages/DataEngineeringPage';
import OnlineLearningPage from './pages/OnlineLearningPage';
import OfflineLearningPage from './pages/OfflineLearningPage';
import EducatorPage from './pages/EducatorPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/school-education" element={<SchoolEducationPage />} />
            <Route path="/hindi-medium" element={<HindiMediumPage />} />
            <Route path="/english-medium" element={<EnglishMediumPage />} />
            <Route path="/english-communication" element={<EnglishCommunicationPage />} />
            <Route path="/technology-courses" element={<TechnologyCoursesPage />} />
            <Route path="/data-engineering" element={<DataEngineeringPage />} />
            <Route path="/online-learning" element={<OnlineLearningPage />} />
            <Route path="/offline-learning" element={<OfflineLearningPage />} />
            <Route path="/educator" element={<EducatorPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <StudentDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
