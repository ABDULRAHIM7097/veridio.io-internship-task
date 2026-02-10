import { useApp } from './context/AppContext';
import { Landing } from './components/Landing';
import { Login } from './components/auth/Login';
import { Register } from './components/auth/Register';
import { ApplicationForm } from './components/ApplicationForm';
import { CandidateDashboard } from './components/candidate/CandidateDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';

function App() {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing />;
      case 'login':
        return <Login />;
      case 'register':
        return <Register />;
      case 'application-form':
        return <ApplicationForm />;
      case 'candidate-dashboard':
        return <CandidateDashboard />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      default:
        return <Landing />;
    }
  };

  return <>{renderPage()}</>;
}

export default App;
