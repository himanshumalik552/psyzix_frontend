import { 
  Box, 
  Card, 
  CardContent, 
  CardHeader, 
  Typography,
  Avatar,
  Chip,
  Divider,
  Stack,
  Link,
} from "@mui/material";
import { 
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
  Person
} from "@mui/icons-material";
import type { UserProfile } from "../../../types/profile";


interface ReviewStepProps {
  profile: UserProfile;
}

export function ReviewStep({ profile }: ReviewStepProps) {
  const getInitials = () => {
    const first = profile.firstName?.[0] || '';
    const last = profile.lastName?.[0] || '';
    return `${first}${last}`.toUpperCase();
  };

  return (
    <Card elevation={2}>
      <CardHeader>
        <Typography variant="h5" component="h2" gutterBottom>
          Review Your Profile
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Please review all the information before submitting your profile
        </Typography>
      </CardHeader>
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Header Section */}
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', gap: 3, textAlign: { xs: 'center', sm: 'left' } }}>
            <Avatar
              src={profile.profilePicture}
              alt="Profile picture"
              sx={{ width: 120, height: 120, fontSize: '2rem' }}
            >
              {getInitials() || <Person sx={{ fontSize: '2rem' }} />}
            </Avatar>
            
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" gutterBottom>
                {profile.firstName} {profile.lastName}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {profile.jobTitle}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
                <Business fontSize="small" color="action" />
                <Typography variant="body1">{profile.company}</Typography>
                {profile.yearsExperience && (
                  <>
                    <Typography color="text.secondary">•</Typography>
                    <Typography color="text.secondary">{profile.yearsExperience} experience</Typography>
                  </>
                )}
              </Box>
            </Box>
          </Box>

          {/* Bio Section */}
          {profile.bio && (
            <>
              <Box>
                <Typography variant="h6" gutterBottom>
                  About
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {profile.bio}
                </Typography>
              </Box>
              <Divider />
            </>
          )}

          {/* Contact Information */}
          <Box>
            <Typography variant="h6" gutterBottom>
              Contact Information
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email fontSize="small" color="action" />
                <Typography>{profile.email}</Typography>
              </Box>
              {profile.phone && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone fontSize="small" color="action" />
                  <Typography>{profile.phone}</Typography>
                </Box>
              )}
            </Stack>
          </Box>

          <Divider />

          {/* Professional Information */}
          <Box>
            <Typography variant="h6" gutterBottom>
              Professional Information
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Business fontSize="small" color="action" />
              <Typography>{profile.jobTitle} at {profile.company}</Typography>
            </Box>
            {profile.yearsExperience && (
              <Typography color="text.secondary">
                Experience: {profile.yearsExperience}
              </Typography>
            )}
          </Box>

          <Divider />

          {/* Education */}
          {(profile.school || profile.degree) && (
            <>
              <Box>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <School fontSize="small" />
                  Education
                </Typography>
                <Box>
                  <Typography variant="body1" gutterBottom>{profile.degree}</Typography>
                  <Typography color="text.secondary">{profile.school}</Typography>
                  <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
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
                </Box>
              </Box>
              <Divider />
            </>
          )}

          {/* Skills */}
          {profile.skills.length > 0 && (
            <>
              <Box>
                <Typography variant="h6" gutterBottom>
                  Skills
                </Typography>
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
              </Box>
              <Divider />
            </>
          )}

          {/* Interests */}
          {profile.interests.length > 0 && (
            <>
              <Box>
                <Typography variant="h6" gutterBottom>
                  Interests & Hobbies
                </Typography>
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
              </Box>
              <Divider />
            </>
          )}

          {/* Certifications */}
          {profile.certifications && (
            <>
              <Box>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <EmojiEvents fontSize="small" />
                  Certifications & Awards
                </Typography>
                <Typography color="text.secondary" sx={{ whiteSpace: 'pre-line' }}>
                  {profile.certifications}
                </Typography>
              </Box>
              <Divider />
            </>
          )}

          {/* Social Links */}
          {(profile.githubUrl || profile.twitterUrl || profile.portfolioUrl || profile.linkedInUrl || profile.otherUrl) && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Social Links
              </Typography>
              <Stack spacing={1}>
                {profile.linkedInUrl && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinkedIn fontSize="small" color="primary" />
                    <Link href={profile.linkedInUrl} target="_blank" rel="noopener noreferrer">
                      LinkedIn Profile
                    </Link>
                  </Box>
                )}
                {profile.githubUrl && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <GitHub fontSize="small" color="action" />
                    <Link href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub Profile
                    </Link>
                  </Box>
                )}
                {profile.twitterUrl && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Twitter fontSize="small" color="action" />
                    <Link href={profile.twitterUrl} target="_blank" rel="noopener noreferrer">
                      Twitter/X Profile
                    </Link>
                  </Box>
                )}
                {profile.portfolioUrl && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Language fontSize="small" color="action" />
                    <Link href={profile.portfolioUrl} target="_blank" rel="noopener noreferrer">
                      Portfolio Website
                    </Link>
                  </Box>
                )}
                {profile.otherUrl && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinkIcon fontSize="small" color="action" />
                    <Link href={profile.otherUrl} target="_blank" rel="noopener noreferrer">
                      Other Link
                    </Link>
                  </Box>
                )}
              </Stack>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}