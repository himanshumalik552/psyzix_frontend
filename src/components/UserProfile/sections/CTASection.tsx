import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import { ArrowForward, PlayArrow } from "@mui/icons-material";
import type { BenefitItem } from "../../../data/landingData";


interface CTAButton {
  text: string;
  action: () => void;
}

interface CTASectionProps {
  title: string;
  description: string;
  primaryCTA: CTAButton;
  secondaryCTA?: CTAButton;
  benefits?: BenefitItem[];
  backgroundColor?: string;
}

export function CTASection({ 
  title, 
  description, 
  primaryCTA, 
  secondaryCTA, 
  benefits,
  backgroundColor = 'primary.main'
}: CTASectionProps) {
  return (
    <Box
      sx={{
        py: 8,
        background: backgroundColor === 'primary.main' 
          ? 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)'
          : backgroundColor,
        color: backgroundColor === 'primary.main' ? 'white' : 'inherit',
        position: 'relative',
        overflow: 'hidden'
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
        <Grid container spacing={6} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }} >
            <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              <Typography 
                variant="h2" 
                gutterBottom
                sx={{ 
                  fontSize: { xs: '2rem', md: '2.8rem' },
                  fontWeight: 700,
                  lineHeight: 1.2,
                  mb: 3
                }}
              >
                {title}
              </Typography>
              
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 4, 
                  opacity: 0.9,
                  fontWeight: 400,
                  lineHeight: 1.6,
                  fontSize: { xs: '1.1rem', md: '1.2rem' },
                  maxWidth: 600
                }}
              >
                {description}
              </Typography>
              
              <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                spacing={3} 
                sx={{ mb: 4 }}
                justifyContent={{ xs: 'center', md: 'flex-start' }}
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
                    minHeight: 56,
                    minWidth: 200,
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
                      minHeight: 56,
                      minWidth: 180,
                      '&:hover': {
                        borderColor: 'white',
                        bgcolor: 'rgba(255,255,255,0.1)',
                        transform: 'translateY(-2px)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                    startIcon={<PlayArrow />}
                  >
                    {secondaryCTA.text}
                  </Button>
                )}
              </Stack>

              {/* Benefits */}
              {benefits && (
                <Grid container spacing={2} sx={{ maxWidth: 600 }}>
                  {benefits.map((benefit, index) => (
                    <Grid size={{ xs: 6, sm: 3 }} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          bgcolor: 'rgba(255,255,255,0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            bgcolor: 'rgba(255,255,255,0.2)',
                            transform: 'translateY(-2px)'
                          }
                        }}
                      >
                        <CardContent sx={{ p: 2, textAlign: 'center' }}>
                          <benefit.icon sx={{ fontSize: 24, color: '#ffd700', mb: 1 }} />
                          <Typography 
                            variant="caption" 
                            sx={{ 
                              color: 'white',
                              fontSize: '0.8rem',
                              fontWeight: 500,
                              display: 'block'
                            }}
                          >
                            {benefit.title}
                          </Typography>
                          <Typography 
                            variant="caption" 
                            sx={{ 
                              color: 'rgba(255,255,255,0.8)',
                              fontSize: '0.7rem',
                              display: 'block',
                              mt: 0.5
                            }}
                          >
                            {benefit.description}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Grid>
          
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ 
              textAlign: 'center',
              display: { xs: 'none', md: 'block' }
            }}>
              {/* CTA Illustration */}
              <Box
                sx={{
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -20,
                    left: -20,
                    right: -20,
                    bottom: -20,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.1)',
                    animation: 'pulse 2s infinite'
                  },
                  '@keyframes pulse': {
                    '0%': {
                      transform: 'scale(1)',
                      opacity: 1
                    },
                    '100%': {
                      transform: 'scale(1.1)',
                      opacity: 0
                    }
                  }
                }}
              >
                <ArrowForward sx={{ fontSize: 48, color: 'white' }} />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}