import { 
  Box, 
  Card, 
  CardContent, 
  CardHeader, 
  TextField, 
  Typography,
  InputAdornment
} from "@mui/material";
import { GitHub, Twitter, Language, Link as LinkIcon } from "@mui/icons-material";
import type { UserProfile } from "../../../utils/types";

interface SocialLinksStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  errors: Record<string, string>;
}

export function SocialLinksStep({ profile, updateProfile, }: SocialLinksStepProps) {
  return (
    <Card elevation={2}>
      <CardHeader>
        <Typography variant="h5" component="h2" gutterBottom>
          Social Links
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Connect your professional and personal online presence
        </Typography>
      </CardHeader>
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            label="GitHub Profile"
            type="url"
            placeholder="https://github.com/yourusername"
            value={profile.githubUrl}
            onChange={(e) => updateProfile({ githubUrl: e.target.value })}
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <GitHub color="action" />
                </InputAdornment>
              ),
            }}
            helperText="Optional"
          />
          
          <TextField
            fullWidth
            label="Twitter/X Profile"
            type="url"
            placeholder="https://twitter.com/yourusername"
            value={profile.twitterUrl}
            onChange={(e) => updateProfile({ twitterUrl: e.target.value })}
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Twitter color="action" />
                </InputAdornment>
              ),
            }}
            helperText="Optional"
          />
          
          <TextField
            fullWidth
            label="Portfolio Website"
            type="url"
            placeholder="https://yourportfolio.com"
            value={profile.portfolioUrl}
            onChange={(e) => updateProfile({ portfolioUrl: e.target.value })}
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Language color="action" />
                </InputAdornment>
              ),
            }}
            helperText="Optional"
          />
          
          <TextField
            fullWidth
            label="Other Profile/Website"
            type="url"
            placeholder="Any other relevant link"
            value={profile.otherUrl}
            onChange={(e) => updateProfile({ otherUrl: e.target.value })}
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LinkIcon color="action" />
                </InputAdornment>
              ),
            }}
            helperText="Optional"
          />
        </Box>
      </CardContent>
    </Card>
  );
}