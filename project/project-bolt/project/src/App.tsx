import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/layout/Header';
import Home from './pages/Home.tsx';
import Jobs from './pages/Jobs.tsx';
import JobDetail from './pages/JobDetail.tsx';
import Dashboard from './pages/Dashboard.tsx';
import EmployerPostJob from './pages/employer-post-job.tsx';
import Contact from './pages/Contact.tsx';
import Login from './pages/auth/Login.tsx';
import Register from './pages/auth/Register.tsx';
import EmployerApplicants from './pages/EmployerApplicants.tsx';
import AdminDashboard from './pages/AdminDashboard.tsx';
import UserDashboard from './pages/UserDashboard.tsx';
import AppliedJobs from './pages/AppliedJobs.tsx';

function AppContent() {
  const { currentPage } = useApp();

  switch (currentPage) {
    case 'home':
      return <Home />;
    case 'jobs':
      return <Jobs />;
    case 'job-detail':
      return <JobDetail />;
    case 'employer-post-job':
      return <EmployerPostJob />;
    case 'seeker-dashboard':
      return <AppliedJobs />;
    case 'user-dashboard':
      return <UserDashboard />;
    case 'employer-dashboard':
      return <Dashboard />;
    case 'admin-dashboard':
      return <AdminDashboard />;
    case 'employer-applicants':
      return <EmployerApplicants />;
    case 'contact':
      return <Contact />;
    case 'login':
      return <Login />;
    case 'register':
      return <Register />;
    default:
      return <Login />;
  }
}

function AppLayout() {
  const { currentPage } = useApp();
  const hideHeader = currentPage === 'login' || currentPage === 'register';
  return (
    <>
      {!hideHeader && <Header />}
      <AppContent />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </AppProvider>
  );
}

export default App;