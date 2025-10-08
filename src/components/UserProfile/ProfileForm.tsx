import { useState } from "react";
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Paper, 
  Stepper, 
  Step, 
  StepLabel, 
  LinearProgress,
  Card,
  CardContent,
  useTheme,
  useMediaQuery
} from "@mui/material";
import { BasicInfoStep } from "./form-steps/BasicInfoStep";
import { ProfessionalInfoStep } from "./form-steps/ProfessionalInfoStep";
import { EducationStep } from "./form-steps/EducationStep";
import { SkillsStep } from "./form-steps/SkillsStep";
import { SocialLinksStep } from "./form-steps/SocialLinksStep";
import { ProfilePictureStep } from "./form-steps/ProfilePictureStep";
import { ReviewStep } from "./form-steps/ReviewStep";
import type { UserProfile } from "../../types/profile";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useSnackbar } from 'notistack';

const steps = [
  { id: 1, title: "Basic Info", description: "Contact details" },
  { id: 2, title: "Professional", description: "Work experience" },
  { id: 3, title: "Education", description: "Academic background" },
  { id: 4, title: "Skills", description: "Technical abilities" },
  { id: 5, title: "Social Links", description: "Online presence" },
  { id: 6, title: "Profile", description: "Photo and bio" },
  { id: 7, title: "Review", description: "Final check" },
];

interface ProfileFormProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  onComplete: () => void;
}

export function ProfileForm({ profile, updateProfile, onComplete }: ProfileFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { enqueueSnackbar } = useSnackbar();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!profile.firstName.trim()) newErrors.firstName = "First name is required";
        if (!profile.lastName.trim()) newErrors.lastName = "Last name is required";
        if (!profile.email.trim()) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(profile.email)) newErrors.email = "Invalid email format";
        break;
      
      case 2:
        if (!profile.jobTitle.trim()) newErrors.jobTitle = "Job title is required";
        if (!profile.company.trim()) newErrors.company = "Company is required";
        break;
      
      case 3:
        if (!profile.school.trim()) newErrors.school = "School/University is required";
        if (!profile.degree.trim()) newErrors.degree = "Degree is required";
        break;
      
      case 4:
        if (profile.skills.length === 0) newErrors.skills = "At least one skill is required";
        break;
      
      case 6:
        if (!profile.bio.trim()) newErrors.bio = "Professional bio is required";
        else if (profile.bio.length > 500) newErrors.bio = "Bio must be 500 characters or less";
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
      
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    } else {
      enqueueSnackbar("Please fill in all required fields", { variant: 'error' });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepNumber: number) => {
    if (stepNumber <= currentStep || completedSteps.includes(stepNumber - 1)) {
      setCurrentStep(stepNumber);
    }
  };

  const handleComplete = () => {
    if (validateStep(currentStep)) {
      onComplete();
      enqueueSnackbar("Profile created successfully!", { variant: 'success' });
    } else {
      enqueueSnackbar("Please fill in all required fields", { variant: 'error' });
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <BasicInfoStep profile={profile} updateProfile={updateProfile} errors={errors} />;
      case 2:
        return <ProfessionalInfoStep profile={profile} updateProfile={updateProfile} errors={errors} />;
      case 3:
        return <EducationStep profile={profile} updateProfile={updateProfile} errors={errors} />;
      case 4:
        return <SkillsStep profile={profile} updateProfile={updateProfile} errors={errors} />;
      case 5:
        return <SocialLinksStep profile={profile} updateProfile={updateProfile} errors={errors} />;
      case 6:
        return <ProfilePictureStep profile={profile} updateProfile={updateProfile} errors={errors} />;
      case 7:
        return <ReviewStep profile={profile} />;
      default:
        return null;
    }
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h3" component="h1">
            Create Your Profile
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Step {currentStep} of {steps.length}
          </Typography>
        </Box>
        
        {/* Progress Bar */}
        <LinearProgress 
          variant="determinate" 
          value={progress} 
          sx={{ mb: 4, height: 8, borderRadius: 4 }} 
        />
        
        {/* Stepper */}
        <Paper elevation={0} sx={{ p: 3, mb: 4, bgcolor: 'grey.50' }}>
          <Stepper 
            activeStep={currentStep - 1} 
            orientation={isMobile ? "vertical" : "horizontal"}
            sx={{
              '& .MuiStepLabel-label': {
                fontSize: '0.875rem',
                fontWeight: 500,
              },
              '& .MuiStepLabel-label.Mui-active': {
                fontWeight: 600,
              },
              '& .MuiStepLabel-label.Mui-completed': {
                fontWeight: 500,
              },
              '& .MuiStep-root': {
                mb: isMobile ? 2 : 0,
              },
              '& .MuiStepConnector-root': {
                ml: isMobile ? 0 : 1,
                mr: isMobile ? 0 : 1,
              }
            }}
          >
            {steps.map((step, index) => (
              <Step 
                key={step.id}
                sx={{ 
                  cursor: (index < currentStep || completedSteps.includes(index)) ? 'pointer' : 'default',
                  '& .MuiStepLabel-root': {
                    pb: isMobile ? 1 : 0,
                  }
                }}
                onClick={() => handleStepClick(step.id)}
              >
                <StepLabel>
                  <Box>
                    <Typography variant="body2" fontWeight={index === currentStep - 1 ? 600 : 500}>
                      {step.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {step.description}
                    </Typography>
                  </Box>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>
      </Box>

      {/* Form Content */}
      <Box sx={{ mb: 4 }}>
        {renderStep()}
      </Box>

      {/* Navigation */}
      <Card elevation={1}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              variant="outlined"
              startIcon={<ChevronLeft size={20} />}
              sx={{ minWidth: 120 }}
            >
              Previous
            </Button>

            {currentStep === steps.length ? (
              <Button 
                onClick={handleComplete} 
                variant="contained"
                startIcon={<Check size={20} />}
                sx={{ minWidth: 140 }}
              >
                Complete Profile
              </Button>
            ) : (
              <Button 
                onClick={handleNext} 
                variant="contained"
                endIcon={<ChevronRight size={20} />}
                sx={{ minWidth: 120 }}
              >
                Next
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}