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
  Grid
} from "@mui/material";
import type { UserProfile } from "../../../utils/types";

interface EducationStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  errors: Record<string, string>;
}

export function EducationStep({ profile, updateProfile, errors }: EducationStepProps) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  return (
    <Card elevation={2}>
      <CardHeader>
        <Typography variant="h5" component="h2" gutterBottom>
          Education
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Share details about your educational background
        </Typography>
      </CardHeader>
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            label="School/University"
            placeholder="e.g., Stanford University, MIT"
            value={profile.school}
            onChange={(e) => updateProfile({ school: e.target.value })}
            error={!!errors.school}
            helperText={errors.school}
            required
            variant="outlined"
          />
          
          <TextField
            fullWidth
            label="Degree"
            placeholder="e.g., Bachelor of Science in Computer Science"
            value={profile.degree}
            onChange={(e) => updateProfile({ degree: e.target.value })}
            error={!!errors.degree}
            helperText={errors.degree}
            required
            variant="outlined"
          />
          
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Graduation Year</InputLabel>
                <Select
                  value={profile.graduationYear}
                  onChange={(e) => updateProfile({ graduationYear: e.target.value })}
                  label="Graduation Year"
                >
                  <MenuItem value="">
                    <em>Select year</em>
                  </MenuItem>
                  {years.map(year => (
                    <MenuItem key={year} value={year.toString()}>
                      {year}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="GPA"
                placeholder="e.g., 3.8/4.0"
                value={profile.gpa}
                onChange={(e) => updateProfile({ gpa: e.target.value })}
                variant="outlined"
                helperText="Optional"
              />
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
}