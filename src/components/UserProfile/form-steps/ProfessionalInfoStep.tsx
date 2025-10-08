import { 
  Box, 
  Card, 
  CardContent, 
  CardHeader, 
  TextField, 
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import type { UserProfile } from "../../../utils/types";

interface ProfessionalInfoStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  errors: Record<string, string>;
}

export function ProfessionalInfoStep({ profile, updateProfile, errors }: ProfessionalInfoStepProps) {
  return (
    <Card elevation={2}>
      <CardHeader>
        <Typography variant="h5" component="h2" gutterBottom>
          Professional Information
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Tell us about your current role and professional background
        </Typography>
      </CardHeader>
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            label="Job Title"
            placeholder="e.g., Software Engineer, Product Manager"
            value={profile.jobTitle}
            onChange={(e) => updateProfile({ jobTitle: e.target.value })}
            error={!!errors.jobTitle}
            helperText={errors.jobTitle}
            required
            variant="outlined"
          />
          
          <TextField
            fullWidth
            label="Company"
            placeholder="e.g., Google, Microsoft, Startup Inc."
            value={profile.company}
            onChange={(e) => updateProfile({ company: e.target.value })}
            error={!!errors.company}
            helperText={errors.company}
            required
            variant="outlined"
          />
          
          <FormControl fullWidth variant="outlined">
            <InputLabel>Years of Experience</InputLabel>
            <Select
              value={profile.yearsExperience}
              onChange={(e) => updateProfile({ yearsExperience: e.target.value })}
              label="Years of Experience"
            >
              <MenuItem value="">
                <em>Select years of experience</em>
              </MenuItem>
              <MenuItem value="0-1">0-1 years</MenuItem>
              <MenuItem value="2-3">2-3 years</MenuItem>
              <MenuItem value="4-5">4-5 years</MenuItem>
              <MenuItem value="6-10">6-10 years</MenuItem>
              <MenuItem value="11-15">11-15 years</MenuItem>
              <MenuItem value="16+">16+ years</MenuItem>
            </Select>
          </FormControl>
          
          <TextField
            fullWidth
            label="LinkedIn Profile URL"
            type="url"
            placeholder="https://linkedin.com/in/yourprofile"
            value={profile.linkedInUrl}
            onChange={(e) => updateProfile({ linkedInUrl: e.target.value })}
            variant="outlined"
            helperText="Optional"
          />
        </Box>
      </CardContent>
    </Card>
  );
}