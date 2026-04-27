import { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { Sidebar, Header } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { CrimesPage } from './pages/CrimesPage';
import { AddCrimePage } from './pages/AddCrimePage';
import { SuspectManagementPage } from './pages/SuspectManagementPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';
import { lightTheme, darkTheme } from './styles/theme';
import { mockCrimeData } from './utils/mockData';
import './styles/globals.scss';
import './styles/layout.scss';
import './styles/table.scss';
import './styles/form.scss';
import './styles/auth.scss';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [crimes, setCrimes] = useState(mockCrimeData);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [authPage, setAuthPage] = useState('login');

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    const storedRole = localStorage.getItem('userRole');
    if (storedUser && storedRole) {
      setCurrentUser(JSON.parse(storedUser));
      setUserRole(storedRole);
      setIsAuthenticated(true);
    }
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setUserRole(user.role);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userRole');
    setCurrentUser(null);
    setUserRole(null);
    setIsAuthenticated(false);
    setAuthPage('login');
  };

  const handleThemeChange = () => {
    setDarkMode(!darkMode);
  };

  const handleAddCrime = (newCrime) => {
    const crimeWithUser = { ...newCrime, addedBy: currentUser?.email || 'unknown' };
    setCrimes([crimeWithUser, ...crimes]);
  };

  const handleUpdateCrime = (updatedCrime) => {
    setCrimes(crimes.map((c) => (c.id === updatedCrime.id ? updatedCrime : c)));
  };

  const handleDeleteCrime = (crimeId) => {
    setCrimes(crimes.filter((c) => c.id !== crimeId));
  };

  const handleSuspectStatusUpdate = (crimeId, suspectId, newStatus) => {
    setCrimes(
      crimes.map((crime) => {
        if (crime.id === crimeId) {
          return {
            ...crime,
            suspects: crime.suspects.map((suspect) =>
              suspect.id === suspectId ? { ...suspect, status: newStatus } : suspect
            ),
          };
        }
        return crime;
      })
    );
  };

  const canAccessPage = (pageId) => {
    if (userRole === 'admin') return true;
    if (userRole === 'user') {
      return ['dashboard', 'add-crime', 'my-crimes'].includes(pageId);
    }
    return false;
  };

  const renderPage = () => {
    if (!canAccessPage(currentPage)) {
      setCurrentPage('dashboard');
      return <DashboardPage crimes={crimes} userRole={userRole} onPageChange={setCurrentPage} />;
    }

    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage crimes={crimes} userRole={userRole} onPageChange={setCurrentPage} currentUser={currentUser} />;
      case 'crimes':
        return (
          <CrimesPage
            crimes={crimes}
            onCrimeUpdated={handleUpdateCrime}
            onCrimeDeleted={handleDeleteCrime}
          />
        );
      case 'add-crime':
        return <AddCrimePage onCrimeAdded={handleAddCrime} currentUser={currentUser} />;
      case 'my-crimes':
        const userCrimes = crimes.filter(c => c.addedBy === currentUser?.email);
        return (
          <CrimesPage
            crimes={userCrimes}
            onCrimeUpdated={handleUpdateCrime}
            onCrimeDeleted={handleDeleteCrime}
            title="My Crime Reports"
          />
        );
      case 'suspects':
        return <SuspectManagementPage crimes={crimes} onSuspectStatusUpdate={handleSuspectStatusUpdate} />;
      case 'analytics':
        return <AnalyticsPage crimes={crimes} />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage crimes={crimes} userRole={userRole} onPageChange={setCurrentPage} currentUser={currentUser} />;
    }
  };

  const getNavItems = () => {
    if (userRole === 'admin') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'crimes', label: 'Crime Records', icon: '📋' },
        { id: 'add-crime', label: 'Register Crime', icon: '➕' },
        { id: 'suspects', label: 'Suspect Management', icon: '👥' },
        { id: 'analytics', label: 'Analytics', icon: '📈' },
        { id: 'settings', label: 'Settings', icon: '⚙️' },
      ];
    }

    return [
      { id: 'dashboard', label: 'Dashboard', icon: '📊' },
      { id: 'add-crime', label: 'Add Crime', icon: '➕' },
      { id: 'my-crimes', label: 'My Crimes', icon: '📋' },
    ];
  };

  const currentTheme = darkMode ? darkTheme : lightTheme;

  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={currentTheme}>
        <CssBaseline />
        {authPage === 'login' ? (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onRegisterClick={() => setAuthPage('register')}
          />
        ) : (
          <RegisterPage
            onRegister={handleLoginSuccess}
            onLoginClick={() => setAuthPage('login')}
          />
        )}
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          height: '100vh',
          backgroundColor: darkMode ? '#121212' : '#f5f5f5',
          color: darkMode ? 'white' : 'inherit',
        }}
      >
        {!isMobile && (
          <Box
            sx={{
              width: 250,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              overflowY: 'auto',
              boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Box sx={{ p: 2, fontSize: '1.2rem', fontWeight: 600, borderBottom: '2px solid rgba(255, 255, 255, 0.2)' }}>
              🚔 Police Portal
            </Box>
            <Box component="nav">
              {getNavItems().map((item) => (
                <Box
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  sx={{
                    p: 2,
                    cursor: 'pointer',
                    backgroundColor: currentPage === item.id ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    borderLeft: currentPage === item.id ? '3px solid white' : '3px solid transparent',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  <span style={{ marginRight: '10px' }}>{item.icon}</span>
                  {item.label}
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {isMobile && (
          <Sidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}

        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Header
            onMenuClick={() => setSidebarOpen(true)}
            darkMode={darkMode}
            onThemeChange={handleThemeChange}
            currentUser={currentUser}
            onLogout={handleLogout}
          />

          <Box
            sx={{
              flex: 1,
              overflowY: 'auto',
              p: 2,
              backgroundColor: darkMode ? '#121212' : '#f5f5f5',
            }}
          >
            {renderPage()}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
