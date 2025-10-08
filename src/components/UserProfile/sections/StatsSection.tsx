import { Box, Container, Grid, Typography, Paper } from "@mui/material";
import type { StatItem } from "../../../data/landingData";

interface StatsSectionProps {
  stats: StatItem[];
  title?: string;
  backgroundColor?: string;
  variant?: 'default' | 'gradient' | 'outlined';
}

export function StatsSection({ 
  stats, 
  title, 
  backgroundColor = 'primary.main',
  variant = 'default'
}: StatsSectionProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'gradient':
        return {
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white'
        };
      case 'outlined':
        return {
          bgcolor: 'transparent',
          border: 2,
          borderColor: 'primary.main',
          color: 'primary.main'
        };
      default:
        return {
          bgcolor: backgroundColor,
          color: 'white'
        };
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {title && (
        <Typography 
          variant="h2" 
          align="center" 
          gutterBottom 
          sx={{ mb: 4 }}
        >
          {title}
        </Typography>
      )}
      
      <Paper 
        elevation={variant === 'outlined' ? 0 : 8} 
        sx={{ 
          p: 4, 
          borderRadius: 3,
          ...getVariantStyles()
        }}
      >
        <Grid container spacing={4}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 6, md: 12 / stats.length }} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h3" 
                  sx={{ 
                    fontWeight: 700, 
                    mb: 1,
                    fontSize: { xs: '2rem', md: '3rem' }
                  }}
                >
                  {stat.number}
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    opacity: variant === 'outlined' ? 1 : 0.9,
                    fontSize: { xs: '0.9rem', md: '1rem' }
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Container>
  );
}