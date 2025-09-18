import { useState } from "react";
import { 
  User, 
  Bell, 
  Download, 
  Shield, 
  Trash2, 
  Save,
  Mail,
  GraduationCap,
  Target,
  MapPin,
  DollarSign,
  Clock,
  BookOpen,
  ToggleLeft,
  ToggleRight
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const Settings = () => {
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    education: "B.Tech Computer Science",
    skills: "JavaScript, React, Node.js, Python",
    certifications: "AWS Cloud Practitioner, Google Analytics",
    careerGoal: "Full Stack Developer"
  });

  const [preferences, setPreferences] = useState({
    careerPath: "fullstack",
    workType: "hybrid",
    salaryMin: 50000,
    salaryMax: 120000,
    learningPlatform: "coursera",
    studyHours: 10
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    roadmapReminders: true
  });

  const [privacy, setPrivacy] = useState({
    dataStorage: true
  });

  const handleSaveProfile = () => {
    // Implementation for saving profile data
    console.log("Profile saved:", profileData);
  };

  const handleExportReport = () => {
    // Implementation for exporting career report as PDF
    console.log("Exporting career report...");
  };

  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset all profile data? This action cannot be undone.")) {
      // Implementation for resetting profile data
      console.log("Profile data reset");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Manage your profile, preferences, and privacy settings
        </p>
      </div>

      {/* Profile Settings */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profile Settings
          </CardTitle>
          <CardDescription>
            Update your personal information and career details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profileData.name}
                onChange={(e) => setProfileData({...profileData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({...profileData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="education">Education Background</Label>
            <Input
              id="education"
              value={profileData.education}
              onChange={(e) => setProfileData({...profileData, education: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">Skills & Technologies</Label>
            <Textarea
              id="skills"
              placeholder="List your skills separated by commas"
              value={profileData.skills}
              onChange={(e) => setProfileData({...profileData, skills: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="certifications">Certifications</Label>
            <Textarea
              id="certifications"
              placeholder="List your certifications"
              value={profileData.certifications}
              onChange={(e) => setProfileData({...profileData, certifications: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="careerGoal">Career Goal / Interest</Label>
            <Input
              id="careerGoal"
              value={profileData.careerGoal}
              onChange={(e) => setProfileData({...profileData, careerGoal: e.target.value})}
            />
          </div>

          <Button onClick={handleSaveProfile} className="w-full">
            <Save className="h-4 w-4 mr-2" />
            Save Profile Changes
          </Button>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Career Preferences
          </CardTitle>
          <CardDescription>
            Set your career path and work preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Preferred Career Path</Label>
              <Select value={preferences.careerPath} onValueChange={(value) => 
                setPreferences({...preferences, careerPath: value})
              }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fullstack">Full Stack Development</SelectItem>
                  <SelectItem value="aiml">AI/Machine Learning</SelectItem>
                  <SelectItem value="datascience">Data Science</SelectItem>
                  <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
                  <SelectItem value="cloud">Cloud Computing</SelectItem>
                  <SelectItem value="mobile">Mobile Development</SelectItem>
                  <SelectItem value="devops">DevOps</SelectItem>
                  <SelectItem value="product">Product Management</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Work Type Preference</Label>
              <Select value={preferences.workType} onValueChange={(value) => 
                setPreferences({...preferences, workType: value})
              }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="onsite">On-site</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Desired Salary Range (USD)
            </Label>
            <div className="px-4">
              <Slider
                value={[preferences.salaryMin, preferences.salaryMax]}
                onValueChange={([min, max]) => 
                  setPreferences({...preferences, salaryMin: min, salaryMax: max})
                }
                max={200000}
                min={30000}
                step={5000}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>${preferences.salaryMin.toLocaleString()}</span>
                <span>${preferences.salaryMax.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Learning Settings */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Learning Preferences
          </CardTitle>
          <CardDescription>
            Customize your learning experience
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Preferred Learning Platform</Label>
            <Select value={preferences.learningPlatform} onValueChange={(value) => 
              setPreferences({...preferences, learningPlatform: value})
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="coursera">Coursera</SelectItem>
                <SelectItem value="udemy">Udemy</SelectItem>
                <SelectItem value="nptel">NPTEL</SelectItem>
                <SelectItem value="edx">edX</SelectItem>
                <SelectItem value="pluralsight">Pluralsight</SelectItem>
                <SelectItem value="udacity">Udacity</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Weekly Study Hours: {preferences.studyHours} hours
            </Label>
            <Slider
              value={[preferences.studyHours]}
              onValueChange={([value]) => 
                setPreferences({...preferences, studyHours: value})
              }
              max={40}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>1 hour</span>
              <span>40 hours</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notification Settings
          </CardTitle>
          <CardDescription>
            Manage your notification preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label className="font-medium">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive updates about your career progress via email
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setNotifications({
                ...notifications, 
                emailNotifications: !notifications.emailNotifications
              })}
            >
              {notifications.emailNotifications ? 
                <ToggleRight className="h-6 w-6 text-primary" /> : 
                <ToggleLeft className="h-6 w-6 text-muted-foreground" />
              }
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label className="font-medium">Roadmap Progress Reminders</Label>
                <p className="text-sm text-muted-foreground">
                  Get reminders about your learning milestones
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setNotifications({
                ...notifications, 
                roadmapReminders: !notifications.roadmapReminders
              })}
            >
              {notifications.roadmapReminders ? 
                <ToggleRight className="h-6 w-6 text-primary" /> : 
                <ToggleLeft className="h-6 w-6 text-muted-foreground" />
              }
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Export & Privacy */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Export & Privacy Controls
          </CardTitle>
          <CardDescription>
            Manage your data and privacy settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-card">
              <div className="flex items-center gap-3">
                <Download className="h-5 w-5 text-primary" />
                <div>
                  <Label className="font-medium">Export Career Report</Label>
                  <p className="text-sm text-muted-foreground">
                    Download a comprehensive PDF report of your career analysis
                  </p>
                </div>
              </div>
              <Button onClick={handleExportReport}>
                Export PDF
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label className="font-medium">Data Storage</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow storing your data to improve recommendations
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPrivacy({
                  ...privacy, 
                  dataStorage: !privacy.dataStorage
                })}
              >
                {privacy.dataStorage ? 
                  <ToggleRight className="h-6 w-6 text-primary" /> : 
                  <ToggleLeft className="h-6 w-6 text-muted-foreground" />
                }
              </Button>
            </div>
          </div>

          <Separator />

          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
            <div className="flex items-center gap-3 mb-3">
              <Trash2 className="h-5 w-5 text-destructive" />
              <Label className="font-medium text-destructive">Danger Zone</Label>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              This action will permanently delete all your profile data, preferences, and progress.
              This cannot be undone.
            </p>
            <Button variant="destructive" onClick={handleResetData}>
              <Trash2 className="h-4 w-4 mr-2" />
              Reset All Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current Settings Summary */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Settings Summary</CardTitle>
          <CardDescription>
            Overview of your current preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <Badge variant="outline">Career Path</Badge>
              <span className="text-sm capitalize">
                {preferences.careerPath.replace(/([A-Z])/g, ' $1')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Work Type</Badge>
              <span className="text-sm capitalize">{preferences.workType}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Study Hours</Badge>
              <span className="text-sm">{preferences.studyHours}h/week</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Platform</Badge>
              <span className="text-sm capitalize">{preferences.learningPlatform}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Notifications</Badge>
              <span className="text-sm">
                {notifications.emailNotifications ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Data Storage</Badge>
              <span className="text-sm">
                {privacy.dataStorage ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;