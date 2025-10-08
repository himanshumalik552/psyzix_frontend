
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleAdminLogin = () => {
    navigate('/admin/login');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        textAlign: 'center',
        p: 3,
      }}
    >
      <Typography variant="h3" component="h1" gutterBottom>
        Welcome to the Admin Portal
      </Typography>
      <Typography variant="h6" component="p" gutterBottom>
        Please log in to access the administration features.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        size="large"
        onClick={handleAdminLogin}
        sx={{ mt: 3 }}
      >
        Admin Login
      </Button>
    </Box>
  );
}