import { useState, useEffect } from 'react';
import { CssBaseline, Box } from '@mui/material';
import { initialProfile, type UserProfile } from './utils/types';
import { LandingPage as UserLandingPage } from './components/UserProfile/LandingPage';
import { ProfileForm } from './components/UserProfile/ProfileForm';
import { ProfileDisplay } from './components/UserProfile/ProfileDisplay';
import { Header } from './components/UserProfile/Header';
import { SnackbarProvider } from 'notistack';
import { Routes, Route, useNavigate } from 'react-router-dom';
import AdminLandingPage from './components/Admin/LandingPages/LandingPage';
import AdminLogin from './components/Admin/authorization/Login';
import AdminApp from './components/Admin/AdminApp';
import AdminProtectedRoute from './components/Admin/authorization/AdminProtectedRoute';

type View = 'landing' | 'form' | 'profile';


export default function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [hasProfile, setHasProfile] = useState(false);
  const navigate = useNavigate();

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
    navigate('/user/form');
  };

  const handleViewProfile = () => {
    setCurrentView('profile');
    navigate('/user/profile');
  };

  const handleEditProfile = () => {
    setCurrentView('form');
    navigate('/user/form');
  };

  const handleCompleteProfile = () => {
    setHasProfile(true);
    setCurrentView('profile');
    navigate('/user/profile');
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
    if (view === 'landing') navigate('/');
    if (view === 'form') navigate('/user/form');
    if (view === 'profile') navigate('/user/profile');
  };

  return (
    <>
      <CssBaseline />
      <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
          <Header
            currentView={currentView}
            onNavigate={handleNavigate}
            hasProfile={hasProfile}
          />
          
          <Box component="main" sx={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={
                <UserLandingPage
                  onStartProfile={handleStartProfile}
                  onViewProfile={handleViewProfile}
                  hasProfile={hasProfile}
                />
              } />
              <Route path="/user/form" element={
                <ProfileForm
                  profile={profile}
                  updateProfile={updateProfile}
                  onComplete={handleCompleteProfile}
                />
              } />
              <Route path="/user/profile" element={
                <ProfileDisplay
                  profile={profile}
                  onEdit={handleEditProfile}
                />
              } />
              <Route path="/admin" element={<AdminLandingPage />} />
              <Route path="/admin/login" element={<AdminLogin setAuthenticated={() => {}} />} />
              <Route path="/admin/dashboard/*" element={<AdminProtectedRoute ><AdminApp /></AdminProtectedRoute>} /> {/* Nested routes for Admin */}
            </Routes>
          </Box>
        </Box>
      </SnackbarProvider>
    </>
  );
}