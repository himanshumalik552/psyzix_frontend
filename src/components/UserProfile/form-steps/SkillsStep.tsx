import { useState } from "react";
import { 
  Box, 
  Card, 
  CardContent, 
  CardHeader, 
  TextField, 
  Typography,
  Button,
  Chip,
  Stack
} from "@mui/material";
import { Add } from "@mui/icons-material";
import type { UserProfile } from "../../../utils/types";

interface SkillsStepProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  errors: Record<string, string>;
}

export function SkillsStep({ profile, updateProfile, errors }: SkillsStepProps) {
  const [newSkill, setNewSkill] = useState("");
  const [newInterest, setNewInterest] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      updateProfile({ skills: [...profile.skills, newSkill.trim()] });
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    updateProfile({ skills: profile.skills.filter(skill => skill !== skillToRemove) });
  };

  const addInterest = () => {
    if (newInterest.trim() && !profile.interests.includes(newInterest.trim())) {
      updateProfile({ interests: [...profile.interests, newInterest.trim()] });
      setNewInterest("");
    }
  };

  const removeInterest = (interestToRemove: string) => {
    updateProfile({ interests: profile.interests.filter(interest => interest !== interestToRemove) });
  };

  const handleSkillKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  const handleInterestKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addInterest();
    }
  };

  return (
    <Card elevation={2}>
      <CardHeader>
        <Typography variant="h5" component="h2" gutterBottom>
          Skills & Interests
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Highlight your technical skills, certifications, and personal interests
        </Typography>
      </CardHeader>
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Technical Skills */}
          <Box>
            <Typography variant="h6" gutterBottom>
              Technical Skills *
            </Typography>
            
            {profile.skills.length > 0 && (
              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }}>
                {profile.skills.map((skill, index) => (
                  <Chip
                    key={index}
                    label={skill}
                    onDelete={() => removeSkill(skill)}
                    color="primary"
                    variant="filled"
                    sx={{ mb: 1 }}
                  />
                ))}
              </Stack>
            )}
            
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                fullWidth
                placeholder="Add a skill (e.g., React, Python, Design)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={handleSkillKeyPress}
                error={!!errors.skills}
                helperText={errors.skills}
                variant="outlined"
              />
              <Button
                onClick={addSkill}
                variant="outlined"
                disabled={!newSkill.trim()}
                sx={{ minWidth: 50 }}
              >
                <Add />
              </Button>
            </Box>
          </Box>

          {/* Interests */}
          <Box>
            <Typography variant="h6" gutterBottom>
              Interests & Hobbies
            </Typography>
            
            {profile.interests.length > 0 && (
              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }}>
                {profile.interests.map((interest, index) => (
                  <Chip
                    key={index}
                    label={interest}
                    onDelete={() => removeInterest(interest)}
                    color="secondary"
                    variant="outlined"
                    sx={{ mb: 1 }}
                  />
                ))}
              </Stack>
            )}
            
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                fullWidth
                placeholder="Add an interest (e.g., Photography, Hiking)"
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                onKeyPress={handleInterestKeyPress}
                variant="outlined"
              />
              <Button
                onClick={addInterest}
                variant="outlined"
                disabled={!newInterest.trim()}
                sx={{ minWidth: 50 }}
              >
                <Add />
              </Button>
            </Box>
          </Box>

          {/* Certifications */}
          <TextField
            fullWidth
            label="Certifications & Awards"
            placeholder="List any relevant certifications, awards, or achievements..."
            value={profile.certifications}
            onChange={(e) => updateProfile({ certifications: e.target.value })}
            multiline
            rows={4}
            variant="outlined"
            helperText="Optional"
          />
        </Box>
      </CardContent>
    </Card>
  );
}