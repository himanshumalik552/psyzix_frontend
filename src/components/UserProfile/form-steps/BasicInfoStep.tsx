import { 
  Box, 
  Card, 
  CardContent, 
  CardHeader, 
  TextField, 
  Typography,
} from "@mui/material";
import type { UserProfile } from "../../../utils/types";

interface BasicInfoStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  errors: Record<string, string>;
}

export function BasicInfoStep({ profile, updateProfile, errors }: BasicInfoStepProps) {
  return (
    <Card elevation={2}>
      <CardHeader>
        <Typography variant="h5" component="h2" gutterBottom>
          Basic Information
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Let's start with your basic contact information
        </Typography>
      </CardHeader>
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            label="First Name"
            placeholder="Enter your first name"
            value={profile.firstName}
            onChange={(e) => updateProfile({ firstName: e.target.value })}
            error={!!errors.firstName}
            helperText={errors.firstName}
            required
            variant="outlined"
          />
          
          <TextField
            fullWidth
            label="Last Name"
            placeholder="Enter your last name"
            value={profile.lastName}
            onChange={(e) => updateProfile({ lastName: e.target.value })}
            error={!!errors.lastName}
            helperText={errors.lastName}
            required
            variant="outlined"
          />
          
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            placeholder="your.email@example.com"
            value={profile.email}
            onChange={(e) => updateProfile({ email: e.target.value })}
            error={!!errors.email}
            helperText={errors.email}
            required
            variant="outlined"
          />
          
          <TextField
            fullWidth
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={profile.phone}
            onChange={(e) => updateProfile({ phone: e.target.value })}
            variant="outlined"
            helperText="Optional"
          />
        </Box>
      </CardContent>
    </Card>
  );
}