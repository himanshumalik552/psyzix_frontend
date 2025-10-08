import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  CardHeader, 
  Chip, 
  Avatar, 

  Grid, 
  Link, 
  Stack
} from "@mui/material";
import { 
  Edit, 
  Email, 
  Phone, 
  Business, 
  School, 
  EmojiEvents, 
  GitHub, 
  Twitter, 
  Language, 
  Link as LinkIcon, 
  LinkedIn,
} from "@mui/icons-material";
import type { UserProfile } from "../../types/profile";

interface ProfileDisplayProps {
  profile: UserProfile;
  onEdit: () => void;
}

export function ProfileDisplay({ profile, onEdit }: ProfileDisplayProps) {
  const getInitials = () => {
    const first = profile.firstName?.[0] || '';
    const last = profile.lastName?.[0] || '';
    return `${first}${last}`.toUpperCase();
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Typography variant="h3" component="h1">
          My Profile
        </Typography>
        <Button 
          onClick={onEdit} 
          variant="contained"
          startIcon={<Edit />}
          sx={{ minWidth: 140 }}
        >
          Edit Profile
        </Button>
      </Box>

      {/* Profile Header Card */}
      <Card elevation={2} sx={{ mb: 4 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', lg: 'row' }, 
            alignItems: { xs: 'center', lg: 'flex-start' }, 
            gap: 4,
            textAlign: { xs: 'center', lg: 'left' }
          }}>
            <Avatar
              src={profile.profilePicture}
              alt="Profile picture"
              sx={{ width: 160, height: 160, fontSize: '3rem' }}
            >
              {getInitials()}
            </Avatar>
            
            <Box sx={{ flex: 1 }}>
              <Typography variant="h3" gutterBottom>
                {profile.firstName} {profile.lastName}
              </Typography>
              <Typography variant="h5" color="text.secondary" gutterBottom>
                {profile.jobTitle}
              </Typography>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: { xs: 'center', lg: 'flex-start' }, 
                gap: 1, 
                mb: 3 
              }}>
                <Business fontSize="small" color="action" />
                <Typography variant="h6">{profile.company}</Typography>
                {profile.yearsExperience && (
                  <>
                    <Typography color="text.secondary">•</Typography>
                    <Typography color="text.secondary">{profile.yearsExperience} experience</Typography>
                  </>
                )}
              </Box>
              
              {profile.bio && (
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ lineHeight: 1.6, maxWidth: 600 }}
                >
                  {profile.bio}
                </Typography>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={4}>
        {/* Main Content */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={4}>
            {/* Skills */}
            {profile.skills.length > 0 && (
              <Card elevation={2}>
                <CardHeader title="Skills" />
                <CardContent>
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    {profile.skills.map((skill, index) => (
                      <Chip
                        key={index}
                        label={skill}
                        color="primary"
                        variant="filled"
                        sx={{ mb: 1 }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            )}

            {/* Education */}
            {(profile.school || profile.degree) && (
              <Card elevation={2}>
                <CardHeader 
                  title="Education"
                  avatar={<School color="primary" />}
                />
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {profile.degree}
                  </Typography>
                  <Typography color="text.secondary" gutterBottom>
                    {profile.school}
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    {profile.graduationYear && (
                      <Typography variant="body2" color="text.secondary">
                        Graduated: {profile.graduationYear}
                      </Typography>
                    )}
                    {profile.gpa && (
                      <Typography variant="body2" color="text.secondary">
                        GPA: {profile.gpa}
                      </Typography>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            )}

            {/* Certifications */}
            {profile.certifications && (
              <Card elevation={2}>
                <CardHeader 
                  title="Certifications & Awards"
                  avatar={<EmojiEvents color="primary" />}
                />
                <CardContent>
                  <Typography 
                    color="text.secondary" 
                    sx={{ whiteSpace: 'pre-line' }}
                  >
                    {profile.certifications}
                  </Typography>
                </CardContent>
              </Card>
            )}

            {/* Interests */}
            {profile.interests.length > 0 && (
              <Card elevation={2}>
                <CardHeader title="Interests & Hobbies" />
                <CardContent>
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    {profile.interests.map((interest, index) => (
                      <Chip
                        key={index}
                        label={interest}
                        color="secondary"
                        variant="outlined"
                        sx={{ mb: 1 }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            )}
          </Stack>
        </Grid>

        {/* Sidebar */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={3}>
            {/* Contact Information */}
            <Card elevation={2}>
              <CardHeader title="Contact" />
              <CardContent>
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Email fontSize="small" color="action" />
                    <Link href={`mailto:${profile.email}`} underline="hover">
                      {profile.email}
                    </Link>
                  </Box>
                  
                  {profile.phone && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Phone fontSize="small" color="action" />
                      <Link href={`tel:${profile.phone}`} underline="hover">
                        {profile.phone}
                      </Link>
                    </Box>
                  )}
                </Stack>
              </CardContent>
            </Card>

            {/* Social Links */}
            {(profile.githubUrl || profile.twitterUrl || profile.portfolioUrl || profile.linkedInUrl || profile.otherUrl) && (
              <Card elevation={2}>
                <CardHeader title="Links" />
                <CardContent>
                  <Stack spacing={2}>
                    {profile.linkedInUrl && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <LinkedIn fontSize="small" color="primary" />
                        <Link 
                          href={profile.linkedInUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          underline="hover"
                        >
                          LinkedIn
                        </Link>
                      </Box>
                    )}
                    
                    {profile.githubUrl && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <GitHub fontSize="small" color="action" />
                        <Link 
                          href={profile.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          underline="hover"
                        >
                          GitHub
                        </Link>
                      </Box>
                    )}
                    
                    {profile.twitterUrl && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Twitter fontSize="small" color="action" />
                        <Link 
                          href={profile.twitterUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          underline="hover"
                        >
                          Twitter/X
                        </Link>
                      </Box>
                    )}
                    
                    {profile.portfolioUrl && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Language fontSize="small" color="action" />
                        <Link 
                          href={profile.portfolioUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          underline="hover"
                        >
                          Portfolio
                        </Link>
                      </Box>
                    )}
                    
                    {profile.otherUrl && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <LinkIcon fontSize="small" color="action" />
                        <Link 
                          href={profile.otherUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          underline="hover"
                        >
                          Other Link
                        </Link>
                      </Box>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            )}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}