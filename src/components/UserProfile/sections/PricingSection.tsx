import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Stack,
  useTheme,
  alpha
} from "@mui/material";
import { CheckCircle, Star } from "@mui/icons-material";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
}

interface PricingSectionProps {
  plans: PricingPlan[];
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
}

export function PricingSection({ 
  plans, 
  title = "Choose Your Plan",
  subtitle = "Start free and upgrade as you grow",
  backgroundColor = 'grey.50'
}: PricingSectionProps) {
  const theme = useTheme();

  return (
    <Box sx={{ 
      py: 8, 
      bgcolor: backgroundColor === 'transparent' ? 'transparent' : backgroundColor 
    }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Chip 
            label="💰 Pricing" 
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
        
        <Grid container spacing={4} justifyContent="center">
          {plans.map((plan, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Card 
                elevation={plan.popular ? 8 : 2}
                sx={{ 
                  height: '100%',
                  position: 'relative',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  border: plan.popular ? 2 : 1,
                  borderColor: plan.popular ? 'primary.main' : 'divider',
                  transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                  '&:hover': {
                    transform: plan.popular ? 'scale(1.08)' : 'scale(1.03)',
                    boxShadow: theme.shadows[16],
                    borderColor: 'primary.main'
                  }
                }}
              >
                {plan.popular && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      zIndex: 1
                    }}
                  >
                    <Chip
                      icon={<Star />}
                      label="Most Popular"
                      color="primary"
                      sx={{
                        fontWeight: 600,
                        '& .MuiChip-icon': {
                          color: 'white'
                        }
                      }}
                    />
                  </Box>
                )}
                
                <CardContent sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Typography 
                      variant="h5" 
                      gutterBottom
                      sx={{ 
                        fontWeight: 600,
                        color: plan.popular ? 'primary.main' : 'text.primary'
                      }}
                    >
                      {plan.name}
                    </Typography>
                    
                    <Stack direction="row" alignItems="baseline" justifyContent="center" spacing={1}>
                      <Typography 
                        variant="h3"
                        sx={{ 
                          fontWeight: 700,
                          color: plan.popular ? 'primary.main' : 'text.primary'
                        }}
                      >
                        {plan.price}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        /{plan.period}
                      </Typography>
                    </Stack>
                  </Box>
                  
                  <List sx={{ flex: 1, py: 0 }}>
                    {plan.features.map((feature, featureIndex) => (
                      <ListItem key={featureIndex} sx={{ px: 0, py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckCircle 
                            sx={{ 
                              fontSize: 20,
                              color: plan.popular ? 'primary.main' : 'success.main'
                            }} 
                          />
                        </ListItemIcon>
                        <ListItemText 
                          primary={feature}
                          primaryTypographyProps={{
                            variant: 'body2',
                            sx: { fontSize: '0.9rem' }
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                  
                  <Button
                    variant={plan.popular ? 'contained' : 'outlined'}
                    size="large"
                    fullWidth
                    sx={{
                      mt: 3,
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 600,
                      ...(plan.popular && {
                        bgcolor: 'primary.main',
                        '&:hover': {
                          bgcolor: 'primary.dark',
                          transform: 'translateY(-2px)',
                          boxShadow: theme.shadows[8]
                        }
                      }),
                      ...(!plan.popular && {
                        '&:hover': {
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          transform: 'translateY(-2px)'
                        }
                      }),
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {plan.name === 'Free' ? 'Get Started' : 'Choose Plan'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="body2" color="text.secondary">
            All plans include 14-day free trial • No setup fees • Cancel anytime
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}