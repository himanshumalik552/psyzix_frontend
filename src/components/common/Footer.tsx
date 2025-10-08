import { 
  Box, 
  Container, 
  Typography, 
  Link, 
  Divider,
  Paper,
  IconButton,
  Stack,
  Avatar
} from "@mui/material";
import { 
  QrCode, 
  Twitter, 
  LinkedIn, 
  GitHub, 
  Email,
  Phone,
  LocationOn
} from "@mui/icons-material";
import { contactInfo, footerLinks } from "../../data/landingData";


export function Footer() {
  return (
    <Paper 
      component="footer" 
      elevation={0} 
      sx={{ 
        mt: 'auto', 
        borderTop: 1, 
        borderColor: 'divider',
        bgcolor: 'grey.900',
        color: 'white'
      }}
    >
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', spacing: 4 }}>
          <Box sx={{ width: { xs: '100%', md: '33.33%' }, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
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
                variant="h6"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #42a5f5 30%, #64b5f6 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                DigitalCard Pro
              </Typography>
            </Box>
            <Typography variant="body2" color="grey.400" sx={{ mb: 3, lineHeight: 1.6 }}>
              The future of professional networking. Create stunning digital business cards,
              share instantly, and track your professional growth with advanced analytics.
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton
                sx={{
                  color: 'grey.400',
                  '&:hover': { color: 'primary.light' }
                }}
              >
                <Twitter />
              </IconButton>
              <IconButton
                sx={{
                  color: 'grey.400',
                  '&:hover': { color: 'primary.light' }
                }}
              >
                <LinkedIn />
              </IconButton>
              <IconButton
                sx={{
                  color: 'grey.400',
                  '&:hover': { color: 'primary.light' }
                }}
              >
                <GitHub />
              </IconButton>
            </Stack>
          </Box>
          
          <Box sx={{ width: { xs: '100%', sm: '50%', md: '16.66%' }, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'white', fontWeight: 600 }}>
              Product
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {footerLinks.product.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  color="grey.400"
                  underline="hover"
                  sx={{ '&:hover': { color: 'white' } }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          </Box>
          
          <Box sx={{ width: { xs: '100%', sm: '50%', md: '16.66%' }, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'white', fontWeight: 600 }}>
              Resources
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {footerLinks.resources.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  color="grey.400"
                  underline="hover"
                  sx={{ '&:hover': { color: 'white' } }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          </Box>
          
          <Box sx={{ width: { xs: '100%', sm: '50%', md: '16.66%' }, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'white', fontWeight: 600 }}>
              Company
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {footerLinks.company.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  color="grey.400"
                  underline="hover"
                  sx={{ '&:hover': { color: 'white' } }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          </Box>
          
          <Box sx={{ width: { xs: '100%', md: '16.66%' }, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'white', fontWeight: 600 }}>
              Contact
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email sx={{ fontSize: 16, color: 'grey.400' }} />
                <Typography variant="body2" color="grey.400">
                  {contactInfo.email}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone sx={{ fontSize: 16, color: 'grey.400' }} />
                <Typography variant="body2" color="grey.400">
                  {contactInfo.phone}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOn sx={{ fontSize: 16, color: 'grey.400' }} />
                <Typography variant="body2" color="grey.400">
                  {contactInfo.address}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
        
        <Divider sx={{ my: 4, borderColor: 'grey.700' }} />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <Box sx={{ width: { xs: '100%', md: '50%' }, mb: { xs: 2, md: 0 } }}>
            <Typography variant="body2" color="grey.400">
              &copy; 2025 DigitalCard Pro. All rights reserved.
            </Typography>
          </Box>
          <Box sx={{
            width: { xs: '100%', md: '50%' },
            display: 'flex',
            justifyContent: { xs: 'flex-start', md: 'flex-end' },
            gap: 3,
            mt: { xs: 2, md: 0 }
          }}>
            {footerLinks.legal.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                color="grey.400"
                underline="hover"
                sx={{ '&:hover': { color: 'white' } }}
              >
                {link.label}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Paper>
  );
}