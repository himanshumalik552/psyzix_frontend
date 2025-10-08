import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  Grid, 
  Chip,
  Stack,
  Avatar,
  useTheme,
  alpha
} from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import type { ProcessStep } from "../../../data/landingData";

interface ProcessSectionProps {
  steps: ProcessStep[];
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export function ProcessSection({ 
  steps, 
  title = "How It Works",
  subtitle = "Get started in minutes",
  backgroundColor = 'transparent',
  imageUrl,
  imageAlt = "Process illustration"
}: ProcessSectionProps) {
  const theme = useTheme();

  return (
    <Box sx={{ 
      py: 8, 
      bgcolor: backgroundColor === 'transparent' ? 'transparent' : backgroundColor 
    }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Chip 
            label="🚀 Process" 
            color="primary" 
            variant="outlined" 
            sx={{ mb: 3, fontSize: '0.9rem', height: 32 }} 
          />
          <Typography 
            variant="h2" 
            gutterBottom
            sx={{ 
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 2
            }}
          >
            {title}
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary"
            sx={{ 
              maxWidth: 600, 
              mx: 'auto',
              lineHeight: 1.6,
              fontSize: { xs: '1rem', md: '1.1rem' }
            }}
          >
            {subtitle}
          </Typography>
        </Box>
        
        <Grid container spacing={4} alignItems="center">
          <Grid  size={{ xs: 12, md: 6 }}>
            <Stack spacing={4}>
              {steps.map((step, index) => (
                <Box key={index} sx={{ position: 'relative' }}>
                  <Card 
                    elevation={2}
                    sx={{ 
                      p: 3,
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': {
                        transform: 'translateX(8px)',
                        boxShadow: theme.shadows[8],
                        borderColor: 'primary.main',
                        '& .step-number': {
                          bgcolor: 'primary.main',
                          color: 'white',
                          transform: 'scale(1.1)'
                        },
                        '& .step-icon': {
                          color: 'primary.main',
                          transform: 'scale(1.1)'
                        }
                      }
                    }}
                  >
                    <Stack direction="row" spacing={3} alignItems="flex-start">
                      <Avatar 
                        className="step-number"
                        sx={{ 
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          color: 'primary.main',
                          width: 48,
                          height: 48,
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {step.step}
                      </Avatar>
                      
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
                          <Typography 
                            variant="h6" 
                            sx={{ 
                              fontWeight: 600,
                              fontSize: '1.1rem'
                            }}
                          >
                            {step.title}
                          </Typography>
                          {step.icon && (
                            <step.icon 
                              className="step-icon"
                              sx={{ 
                                fontSize: 24, 
                                color: 'text.secondary',
                                transition: 'all 0.3s ease'
                              }} 
                            />
                          )}
                        </Stack>
                        
                        <Typography 
                          variant="body2" 
                          color="text.secondary"
                          sx={{ 
                            lineHeight: 1.6,
                            fontSize: '0.9rem'
                          }}
                        >
                          {step.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </Card>
                  
                  {/* Arrow between steps */}
                  {index < steps.length - 1 && (
                    <Box 
                      sx={{ 
                        display: 'flex',
                        justifyContent: 'center',
                        my: 2
                      }}
                    >
                      <ArrowForward 
                        sx={{ 
                          fontSize: 24,
                          color: 'primary.main',
                          transform: 'rotate(90deg)'
                        }} 
                      />
                    </Box>
                  )}
                </Box>
              ))}
            </Stack>
          </Grid>
          
          {imageUrl && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ 
                textAlign: 'center',
                position: 'relative'
              }}>
                <Box
                  sx={{
                    position: 'relative',
                    display: 'inline-block',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -20,
                      left: -20,
                      right: -20,
                      bottom: -20,
                      background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
                      borderRadius: 3,
                      zIndex: -1
                    }
                  }}
                >
                  <ImageWithFallback
                    src={imageUrl}
                    alt={imageAlt}
                    style={{
                      width: '100%',
                      maxWidth: 400,
                      height: 'auto',
                      borderRadius: 16,
                      boxShadow: theme.shadows[8]
                    }}
                  />
                </Box>
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}