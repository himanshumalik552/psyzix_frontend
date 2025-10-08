import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Avatar,
  Stack,
  Rating,
  Chip,
  useTheme,
} from "@mui/material";
import { FormatQuote,  } from "@mui/icons-material";
import type { TestimonialItem } from "../../../data/landingData";


interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
  showRatings?: boolean;
  columns?: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
  };
}

export function TestimonialsSection({ 
  testimonials, 
  title = "What Our Users Say",
  subtitle = "Don't just take our word for it",
  backgroundColor = 'transparent',
  showRatings = true,
  columns = { xs: 1, sm: 2, md: 3, lg: 3 }
}: TestimonialsSectionProps) {
  const theme = useTheme();

  return (
    <Box sx={{ 
      py: 8, 
      bgcolor: backgroundColor === 'transparent' ? 'transparent' : backgroundColor 
    }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Chip 
            label="💬 Testimonials" 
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
        
        <Grid container spacing={3}>
          {testimonials.map((testimonial, index) => (
            <Grid  {...columns} key={index}>
              <Card 
                elevation={2}
                sx={{ 
                  height: '100%',
                  minHeight: 320,
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: theme.shadows[12],
                    '& .quote-icon': {
                      transform: 'scale(1.1)',
                      color: theme.palette.primary.main
                    }
                  }
                }}
              >
                <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ position: 'relative', mb: 2 }}>
                    <FormatQuote 
                      className="quote-icon"
                      sx={{ 
                        fontSize: 32, 
                        color: 'primary.light',
                        opacity: 0.7,
                        transition: 'all 0.3s ease',
                        position: 'absolute',
                        top: -8,
                        left: -8
                      }} 
                    />
                  </Box>
                  
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      flex: 1, 
                      fontStyle: 'italic',
                      lineHeight: 1.6,
                      color: 'text.primary',
                      fontSize: '0.95rem',
                      mb: 3
                    }}
                  >
                    "{testimonial.content}"
                  </Typography>
                  
                  <Box>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar 
                        sx={{ 
                          bgcolor: 'primary.main',
                          width: 48,
                          height: 48,
                          fontSize: '1.1rem',
                          fontWeight: 600
                        }}
                      >
                        {testimonial.avatar}
                      </Avatar>
                      
                      <Box sx={{ flex: 1 }}>
                        <Typography 
                          variant="subtitle1" 
                          sx={{ 
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            mb: 0.5
                          }}
                        >
                          {testimonial.name}
                        </Typography>
                        <Typography 
                          variant="body2" 
                          color="text.secondary"
                          sx={{ fontSize: '0.85rem' }}
                        >
                          {testimonial.role}
                          {testimonial.company && (
                            <>
                              <Box 
                                component="span" 
                                sx={{ 
                                  mx: 1, 
                                  color: 'primary.main',
                                  fontWeight: 600
                                }}
                              >
                                @
                              </Box>
                              {testimonial.company}
                            </>
                          )}
                        </Typography>
                      </Box>
                    </Stack>
                    
                    {showRatings && (
                      <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Rating 
                          value={testimonial.rating} 
                          readOnly 
                          size="small"
                          sx={{ 
                            '& .MuiRating-iconFilled': {
                              color: '#ffc107'
                            }
                          }}
                        />
                        <Typography 
                          variant="caption" 
                          color="text.secondary"
                          sx={{ fontSize: '0.75rem' }}
                        >
                          {testimonial.rating}/5
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="body2" color="text.secondary">
            Join 50,000+ professionals who trust our platform
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}