import { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import { initialProfile, type UserProfile } from './utils/types';
import { LandingPage } from './components/UserProfile/LandingPage';
import { ProfileForm } from './components/UserProfile/ProfileForm';
import { ProfileDisplay } from './components/UserProfile/ProfileDisplay';
import { Header } from './components/UserProfile/Header';
import { Footer } from './components/UserProfile/Footer';
import { SnackbarProvider } from 'notistack';

type View = 'landing' | 'form' | 'profile';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 500,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
  },
});

export default function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [hasProfile, setHasProfile] = useState(false);

  // Load profile from localStorage on component mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      try {
        const parsedProfile = JSON.parse(savedProfile);
        setProfile(parsedProfile);
        setHasProfile(true);
      } catch (error) {
        console.error('Error loading profile from localStorage:', error);
      }
    }
  }, []);

  // Save profile to localStorage whenever it changes
  useEffect(() => {
    if (hasProfile) {
      localStorage.setItem('userProfile', JSON.stringify(profile));
    }
  }, [profile, hasProfile]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const handleStartProfile = () => {
    setCurrentView('form');
  };

  const handleViewProfile = () => {
    setCurrentView('profile');
  };

  const handleEditProfile = () => {
    setCurrentView('form');
  };

  const handleCompleteProfile = () => {
    setHasProfile(true);
    setCurrentView('profile');
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return (
          <LandingPage
            onStartProfile={handleStartProfile}
            onViewProfile={handleViewProfile}
            hasProfile={hasProfile}
          />
        );
      case 'form':
        return (
          <ProfileForm
            profile={profile}
            updateProfile={updateProfile}
            onComplete={handleCompleteProfile}
          />
        );
      case 'profile':
        return (
          <ProfileDisplay
            profile={profile}
            onEdit={handleEditProfile}
          />
        );
      default:
        return null;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
          <Header
            currentView={currentView}
            onNavigate={handleNavigate}
            hasProfile={hasProfile}
          />
          
          <Box component="main" sx={{ flexGrow: 1 }}>
            {renderCurrentView()}
          </Box>
          
          <Footer />
        </Box>
      </SnackbarProvider>
    </ThemeProvider>
  );
}