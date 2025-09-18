import { useState } from "react";
import { ChevronRight, ChevronLeft, User, GraduationCap, Code, Target, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

const ProfileSetup = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    education: "",
    major: "",
    year: "",
    skills: [] as string[],
    interests: [] as string[],
    experience: "",
    goals: ""
  });

  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  const predefinedSkills = [
    "JavaScript", "Python", "React", "Node.js", "Machine Learning", 
    "Data Analysis", "UI/UX Design", "Project Management", "Communication",
    "Leadership", "Problem Solving", "Critical Thinking"
  ];

  const careerInterests = [
    "Software Development", "Data Science", "Cybersecurity", "Cloud Computing",
    "Artificial Intelligence", "Product Management", "Design", "Marketing",
    "Consulting", "Research", "Entrepreneurship", "Teaching"
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill) 
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest) 
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <User className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold">Basic Information</h2>
              <p className="text-muted-foreground">Let's start with your basic details</p>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                  placeholder="Enter your email address"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <GraduationCap className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold">Education Background</h2>
              <p className="text-muted-foreground">Tell us about your educational journey</p>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="education">Institution/University</Label>
                <Input 
                  id="education"
                  value={formData.education}
                  onChange={(e) => setFormData(prev => ({...prev, education: e.target.value}))}
                  placeholder="e.g., MIT, Stanford University"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="major">Major/Field of Study</Label>
                  <Input 
                    id="major"
                    value={formData.major}
                    onChange={(e) => setFormData(prev => ({...prev, major: e.target.value}))}
                    placeholder="e.g., Computer Science"
                  />
                </div>
                <div>
                  <Label htmlFor="year">Graduation Year</Label>
                  <Input 
                    id="year"
                    value={formData.year}
                    onChange={(e) => setFormData(prev => ({...prev, year: e.target.value}))}
                    placeholder="e.g., 2024"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Code className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold">Skills Assessment</h2>
              <p className="text-muted-foreground">Select all skills you have experience with</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {predefinedSkills.map((skill) => (
                <div key={skill} className="flex items-center space-x-2">
                  <Checkbox 
                    id={skill}
                    checked={formData.skills.includes(skill)}
                    onCheckedChange={() => handleSkillToggle(skill)}
                  />
                  <Label htmlFor={skill} className="text-sm cursor-pointer">{skill}</Label>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-sm text-muted-foreground mb-2">Selected Skills:</p>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Target className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold">Career Interests</h2>
              <p className="text-muted-foreground">What career paths interest you most?</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {careerInterests.map((interest) => (
                <div key={interest} className="flex items-center space-x-2">
                  <Checkbox 
                    id={interest}
                    checked={formData.interests.includes(interest)}
                    onCheckedChange={() => handleInterestToggle(interest)}
                  />
                  <Label htmlFor={interest} className="text-sm cursor-pointer">{interest}</Label>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-sm text-muted-foreground mb-2">Selected Interests:</p>
              <div className="flex flex-wrap gap-2">
                {formData.interests.map((interest) => (
                  <Badge key={interest} variant="secondary">{interest}</Badge>
                ))}
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <CheckCircle className="h-12 w-12 mx-auto mb-4 text-success" />
              <h2 className="text-2xl font-bold">Goals & Experience</h2>
              <p className="text-muted-foreground">Share your experience and career goals</p>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="experience">Previous Experience (Optional)</Label>
                <Textarea 
                  id="experience"
                  value={formData.experience}
                  onChange={(e) => setFormData(prev => ({...prev, experience: e.target.value}))}
                  placeholder="Describe any relevant work experience, internships, or projects..."
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="goals">Career Goals</Label>
                <Textarea 
                  id="goals"
                  value={formData.goals}
                  onChange={(e) => setFormData(prev => ({...prev, goals: e.target.value}))}
                  placeholder="What do you want to achieve in your career? Any specific roles or companies you're targeting?"
                  rows={4}
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Profile Setup</CardTitle>
              <CardDescription>Step {currentStep} of {totalSteps}</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">{Math.round(progress)}% Complete</div>
            </div>
          </div>
          <Progress value={progress} className="mt-4" />
        </CardHeader>

        <CardContent className="pt-6">
          {renderStep()}

          <div className="flex justify-between mt-8">
            <Button 
              variant="outline" 
              onClick={handlePrev} 
              disabled={currentStep === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            {currentStep === totalSteps ? (
              <Button className="bg-gradient-primary hover:opacity-90">
                <CheckCircle className="h-4 w-4 mr-2" />
                Complete Setup
              </Button>
            ) : (
              <Button onClick={handleNext}>
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileSetup;