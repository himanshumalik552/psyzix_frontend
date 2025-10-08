import { useState } from "react";
import { 
  Box, 
  Card, 
  CardContent, 
  CardHeader, 
  TextField, 
  Typography,
  Button,
  Avatar,
  Stack,
  Input
} from "@mui/material";
import { CloudUpload, Person } from "@mui/icons-material";
import type { UserProfile } from "../../../utils/types";

interface ProfilePictureStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  errors: Record<string, string>;
}

export function ProfilePictureStep({ profile, updateProfile, errors }: ProfilePictureStepProps) {
  const [imagePreview, setImagePreview] = useState<string>(profile.profilePicture);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        updateProfile({ profilePicture: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const getInitials = () => {
    const first = profile.firstName?.[0] || '';
    const last = profile.lastName?.[0] || '';
    return `${first}${last}`.toUpperCase();
  };

  return (
    <Card elevation={2}>
      <CardHeader>
        <Typography variant="h5" component="h2" gutterBottom>
          Profile Picture & Bio
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Add a professional photo and write a brief bio about yourself
        </Typography>
      </CardHeader>
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Profile Picture Upload */}
          <Box>
            <Typography variant="h6" gutterBottom>
              Profile Picture
            </Typography>
            
            <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 2 }}>
              <Avatar
                src={imagePreview}
                alt="Profile picture"
                sx={{ width: 100, height: 100, fontSize: '2rem' }}
              >
                {getInitials() || <Person sx={{ fontSize: '2rem' }} />}
              </Avatar>
              
              <Box sx={{ flex: 1 }}>
                <Input
                  type="file"
                  
                  onChange={handleImageUpload}
                  sx={{ display: 'none' }}
                  id="profile-picture-upload"
                />
                <label htmlFor="profile-picture-upload">
                  <Button
                    variant="outlined"
                    component="span"
                    startIcon={<CloudUpload />}
                    sx={{ mb: 1 }}
                  >
                    Upload Photo
                  </Button>
                </label>
                <Typography variant="body2" color="text.secondary">
                  Recommended: Square image, at least 200x200px
                </Typography>
              </Box>
            </Stack>
          </Box>

          {/* Professional Bio */}
          <Box>
            <TextField
              fullWidth
              label="Professional Bio"
              placeholder="Write a brief professional bio that highlights your experience, skills, and what makes you unique. This will be the first thing people see on your profile."
              value={profile.bio}
              onChange={(e) => updateProfile({ bio: e.target.value })}
              multiline
              rows={6}
              error={!!errors.bio}
              helperText={errors.bio || `${profile.bio.length}/500 characters`}
              required
              variant="outlined"
              inputProps={{ maxLength: 500 }}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}