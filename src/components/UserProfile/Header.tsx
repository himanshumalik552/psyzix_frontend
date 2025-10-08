import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  useTheme,
  useMediaQuery,
  Avatar
} from "@mui/material";
import { Person, Home, QrCode, AdminPanelSettings } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  currentView: 'landing' | 'form' | 'profile';
  onNavigate: (view: 'landing' | 'form' | 'profile') => void;
  hasProfile: boolean;
}

export function Header({ currentView, onNavigate, hasProfile }: HeaderProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();

  const handleAdminClick = () => {
    navigate('/admin');
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: 'white',
        borderBottom: 1,
        borderColor: 'divider',
        py: 1
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              cursor: 'pointer'
            }}
            onClick={() => onNavigate('landing')}
          >
            <Avatar
              sx={{
                bgcolor: 'primary.main',
                width: 40,
                height: 40
              }}
            >
              <QrCode />
            </Avatar>
            <Typography
              variant="h5"
              component="h1"
              sx={{
                color: 'text.primary',
                fontWeight: 700,
                background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              DigitalCard Pro
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isMobile ? (
              <>
                <IconButton
                  onClick={() => onNavigate('landing')}
                  color={currentView === 'landing' ? 'primary' : 'default'}
                  sx={{
                    bgcolor: currentView === 'landing' ? 'primary.main' : 'transparent',
                    color: currentView === 'landing' ? 'white' : 'text.primary',
                    '&:hover': {
                      bgcolor: currentView === 'landing' ? 'primary.dark' : 'grey.100'
                    }
                  }}
                >
                  <Home />
                </IconButton>
                
                {hasProfile && (
                  <IconButton
                    onClick={() => onNavigate('profile')}
                    color={currentView === 'profile' ? 'primary' : 'default'}
                    sx={{
                      bgcolor: currentView === 'profile' ? 'primary.main' : 'transparent',
                      color: currentView === 'profile' ? 'white' : 'text.primary',
                      '&:hover': {
                        bgcolor: currentView === 'profile' ? 'primary.dark' : 'grey.100'
                      }
                    }}
                  >
                    <Person />
                  </IconButton>
                )}
                <IconButton
                  onClick={handleAdminClick}
                  color="default"
                  sx={{
                    '&:hover': {
                      bgcolor: 'grey.100'
                    }
                  }}
                >
                  <AdminPanelSettings />
                </IconButton>
              </>
            ) : (
              <>
                <Button
                  variant={currentView === 'landing' ? 'contained' : 'text'}
                  onClick={() => onNavigate('landing')}
                  startIcon={<Home />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 500,
                    px: 3
                  }}
                >
                  Home
                </Button>
                
                {hasProfile && (
                  <Button
                    variant={currentView === 'profile' ? 'contained' : 'text'}
                    onClick={() => onNavigate('profile')}
                    startIcon={<Person />}
                    sx={{
                      textTransform: 'none',
                      fontWeight: 500,
                      px: 3
                    }}
                  >
                    My Profile
                  </Button>
                )}
                
                <Button
                  variant="outlined"
                  onClick={() => onNavigate('form')}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 500,
                    px: 3,
                    ml: 1
                  }}
                >
                  {hasProfile ? 'Edit Profile' : 'Get Started'}
                </Button>
                <Button
                  variant="text"
                  onClick={handleAdminClick}
                  startIcon={<AdminPanelSettings />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 500,
                    px: 3,
                    ml: 1
                  }}
                >
                  Admin
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}