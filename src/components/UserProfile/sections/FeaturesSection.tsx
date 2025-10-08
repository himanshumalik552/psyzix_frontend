import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Chip,
  Stack,
  useTheme,
  alpha
} from "@mui/material";
import type { FeatureItem } from "../../../data/landingData";

interface FeaturesSectionProps {
  features: FeatureItem[];
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
  showCategories?: boolean;
  columns?: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
  };
}

const categoryColors: Record<string, string> = {
  'Core': 'primary',
  'Sharing': 'secondary', 
  'Analytics': 'success',
  'Security': 'error',
  'Export': 'warning',
  'Business': 'info',
  'AI': 'primary',
  'Profile': 'secondary',
  'Technology': 'success',
  'Design': 'warning'
};

export function FeaturesSection({ 
  features, 
  title = "Powerful Features",
  subtitle = "Everything you need to succeed",
  backgroundColor = 'transparent',
  showCategories = false,
  columns = { xs: 1, sm: 2, md: 3, lg: 3 }
}: FeaturesSectionProps) {
  const theme = useTheme();

  return (
    <Box sx={{ 
      py: 8, 
      bgcolor: backgroundColor === 'transparent' ? 'transparent' : backgroundColor 
    }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Chip 
            label="✨ Features" 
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
          {features.map((feature, index) => (
            <Grid  {...columns} key={index}>
              <Card 
                elevation={2}
                sx={{ 
                  height: '100%',
                  minHeight: 280,
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: theme.shadows[12],
                    borderColor: 'primary.main',
                    '& .feature-icon': {
                      transform: 'scale(1.1)',
                      bgcolor: 'primary.main',
                      color: 'white'
                    }
                  }
                }}
              >
                <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Box
                      className="feature-icon"
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: 'primary.main',
                        transition: 'all 0.3s ease',
                        mb: 2
                      }}
                    >
                      <feature.icon sx={{ fontSize: 28 }} />
                    </Box>
                    
                    {showCategories && feature.category && (
                      <Chip
                        label={feature.category}
                        size="small"
                        variant="outlined"
                        color={categoryColors[feature.category] as any || 'default'}
                        sx={{ 
                          fontSize: '0.75rem',
                          height: 24
                        }}
                      />
                    )}
                  </Stack>
                  
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ 
                      fontWeight: 600,
                      fontSize: '1.1rem',
                      mb: 1.5,
                      lineHeight: 1.3
                    }}
                  >
                    {feature.title}
                  </Typography>
                  
                  <Typography 
                    variant="body2" 
                    color="text.secondary"
                    sx={{ 
                      flex: 1,
                      lineHeight: 1.6,
                      fontSize: '0.9rem'
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}