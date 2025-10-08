import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Chip, 
  Avatar,
  Stack,
  Paper,
  // useTheme,
  // useMediaQuery,
} from "@mui/material";
import { 
  Star, 
  ArrowForward,
  QrCode2,
  Smartphone,
  CloudSync
} from "@mui/icons-material";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import type { BenefitItem } from "../../../data/landingData";

interface CTAButton {
  text: string;
  action: () => void;
}

interface TrustIndicators {
  rating: number;
  text: string;
}

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  primaryCTA: CTAButton;
  secondaryCTA?: CTAButton;
  chipLabel: string;
  imageUrl: string;
  imageAlt: string;
  trustIndicators: TrustIndicators;
  benefits: BenefitItem[];
}

export function HeroSection({ 
  title, 
  subtitle, 
  description, 
  primaryCTA, 
  secondaryCTA, 
  chipLabel, 
  imageUrl, 
  imageAlt, 
  trustIndicators,
  benefits 
}: HeroSectionProps) {
  // const theme = useTheme();
  // const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: '80vh', md: '85vh' },
        display: 'flex',
        alignItems: 'center',
        py: { xs: 4, md: 6 }
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.4
        }}
      />
      
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ maxWidth: 600 }}>
              <Chip 
                label={chipLabel}
                sx={{ 
                  mb: 3, 
                  bgcolor: 'rgba(255,255,255,0.15)', 
                  color: 'white',
                  borderColor: 'rgba(255,255,255,0.3)',
                  fontSize: '0.9rem',
                  height: 36
                }}
                variant="outlined"
              />
              
              <Typography 
                variant="h1" 
                component="h1" 
                sx={{ 
                  fontSize: { xs: '2.2rem', md: '3rem', lg: '3.5rem' },
                  fontWeight: 700,
                  lineHeight: 1.1,
                  mb: 2
                }}
              >
                {title}
                <Box component="span" sx={{ color: '#ffd700', display: 'block' }}>
                  {subtitle}
                </Box>
              </Typography>
              
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 4, 
                  opacity: 0.9,
                  fontWeight: 400,
                  lineHeight: 1.5,
                  fontSize: { xs: '1.1rem', md: '1.25rem' }
                }}
              >
                {description}
              </Typography>
              
              <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                spacing={2} 
                sx={{ mb: 4 }}
              >
                <Button 
                  onClick={primaryCTA.action} 
                  variant="contained"
                  size="large"
                  sx={{ 
                    py: 1.5, 
                    px: 4, 
                    fontSize: '1.1rem',
                    bgcolor: 'white',
                    color: 'primary.main',
                    minHeight: 48,
                    '&:hover': {
                      bgcolor: 'grey.100',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                  endIcon={<ArrowForward />}
                >
                  {primaryCTA.text}
                </Button>
                
                {secondaryCTA && (
                  <Button 
                    onClick={secondaryCTA.action} 
                    variant="outlined"
                    size="large"
                    sx={{ 
                      py: 1.5, 
                      px: 4, 
                      fontSize: '1.1rem',
                      borderColor: 'rgba(255,255,255,0.5)',
                      color: 'white',
                      minHeight: 48,
                      '&:hover': {
                        borderColor: 'white',
                        bgcolor: 'rgba(255,255,255,0.1)',
                        transform: 'translateY(-2px)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {secondaryCTA.text}
                  </Button>
                )}
              </Stack>

              {/* Trust Indicators */}
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex' }}>
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} sx={{ fontSize: 18, color: '#ffd700' }} />
                  ))}
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {trustIndicators.text}
                </Typography>
              </Stack>

              {/* Benefits */}
              <Grid container spacing={2}>
                {benefits.slice(0, 4).map((benefit, index) => (
                  <Grid size={{ xs: 6, sm: 3 }} key={index}>
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1,
                      bgcolor: 'rgba(255,255,255,0.1)',
                      borderRadius: 2,
                      p: 1.5,
                      backdropFilter: 'blur(10px)'
                    }}>
                      <benefit.icon sx={{ fontSize: 20, color: '#ffd700' }} />
                      <Typography variant="caption" sx={{ 
                        color: 'white',
                        fontSize: '0.75rem',
                        fontWeight: 500
                      }}>
                        {benefit.title}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
          
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ 
              textAlign: 'center', 
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: { xs: 300, md: 400 }
            }}>
              {/* Main Card */}
              <Paper
                elevation={20}
                sx={{
                  p: 3,
                  borderRadius: 4,
                  maxWidth: 320,
                  width: '100%',
                  transform: 'rotate(-5deg)',
                  transition: 'transform 0.3s ease',
                  position: 'relative',
                  zIndex: 2,
                  '&:hover': {
                    transform: 'rotate(0deg) scale(1.05)'
                  }
                }}
              >
                <ImageWithFallback
                  src={imageUrl}
                  alt={imageAlt}
                  style={{
                    width: '100%',
                    height: 200,
                    objectFit: 'cover',
                    borderRadius: 12
                  }}
                />
                <Typography variant="h6" sx={{ mt: 2, color: 'text.primary' }}>
                  Smart Digital Cards
                </Typography>
                <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                    <QrCode2 sx={{ fontSize: 18 }} />
                  </Avatar>
                  <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32 }}>
                    <Smartphone sx={{ fontSize: 18 }} />
                  </Avatar>
                  <Avatar sx={{ bgcolor: 'success.main', width: 32, height: 32 }}>
                    <CloudSync sx={{ fontSize: 18 }} />
                  </Avatar>
                </Stack>
              </Paper>

              {/* Background Cards */}
              <Paper
                sx={{
                  position: 'absolute',
                  width: 280,
                  height: 180,
                  borderRadius: 3,
                  bgcolor: 'rgba(255,255,255,0.9)',
                  transform: 'rotate(10deg) translateX(-20px)',
                  zIndex: 1,
                  backdropFilter: 'blur(10px)'
                }}
              />
              <Paper
                sx={{
                  position: 'absolute',
                  width: 260,
                  height: 160,
                  borderRadius: 3,
                  bgcolor: 'rgba(255,255,255,0.7)',
                  transform: 'rotate(-15deg) translateX(30px)',
                  zIndex: 0,
                  backdropFilter: 'blur(5px)'
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}