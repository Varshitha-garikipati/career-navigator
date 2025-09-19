import { useState } from "react";
import { 
  User, 
  Bell, 
  Shield, 
  Download, 
  Settings as SettingsIcon,
  ChevronRight,
  Trash2,
  Eye,
  EyeOff
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    education: "Computer Science, Bachelor's",
    skills: ["JavaScript", "React", "Python", "SQL"],
    careerGoal: "Full Stack Developer"
  });

  const [preferences, setPreferences] = useState({
    careerPath: "full-stack",
    workType: "hybrid",
    salaryMin: 50000,
    salaryMax: 120000
  });

  const [learning, setLearning] = useState({
    platform: "coursera",
    weeklyHours: [15]
  });

  const [notifications, setNotifications] = useState({
    email: true,
    roadmapReminders: true
  });

  const [privacy, setPrivacy] = useState({
    dataStorage: true,
    showData: false
  });

  const [newSkill, setNewSkill] = useState("");

  const handleSaveProfile = () => {
    toast.success("Profile settings saved successfully!");
  };

  const handleExportReport = () => {
    toast.success("Career report exported as PDF!");
  };

  const handleResetData = () => {
    toast.warning("Profile data has been reset!");
  };

  const addSkill = () => {
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      setProfile({
        ...profile,
        skills: [...profile.skills, newSkill.trim()]
      });
      setNewSkill("");
      toast.success("Skill added successfully!");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setProfile({
      ...profile,
      skills: profile.skills.filter(skill => skill !== skillToRemove)
    });
    toast.success("Skill removed successfully!");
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
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="education">Education Background</Label>
            <Input
              id="education"
              value={profile.education}
              onChange={(e) => setProfile({...profile, education: e.target.value})}
              placeholder="e.g., Computer Science, Bachelor's"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="career-goal">Career Goal</Label>
            <Textarea
              id="career-goal"
              value={profile.careerGoal}
              onChange={(e) => setProfile({...profile, careerGoal: e.target.value})}
              placeholder="Describe your career aspirations..."
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-3">
            <Label>Skills & Certifications</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add a new skill..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
              />
              <Button onClick={addSkill}>Add Skill</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="flex items-center gap-1 px-3 py-1"
                >
                  {skill}
                  <button
                    onClick={() => removeSkill(skill)}
                    className="ml-1 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <Button onClick={handleSaveProfile} className="w-full">
            Save Profile Changes
          </Button>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SettingsIcon className="h-5 w-5" />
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
              <Select
                value={preferences.careerPath}
                onValueChange={(value) => setPreferences({...preferences, careerPath: value})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ai-ml">AI/ML Engineer</SelectItem>
                  <SelectItem value="data-science">Data Scientist</SelectItem>
                  <SelectItem value="cybersecurity">Cybersecurity Specialist</SelectItem>
                  <SelectItem value="cloud">Cloud Engineer</SelectItem>
                  <SelectItem value="full-stack">Full Stack Developer</SelectItem>
                  <SelectItem value="product-mgmt">Product Manager</SelectItem>
                  <SelectItem value="devops">DevOps Engineer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Work Type Preference</Label>
              <Select
                value={preferences.workType}
                onValueChange={(value) => setPreferences({...preferences, workType: value})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="on-site">On-site</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <Label>Desired Salary Range (USD)</Label>
            <div className="px-4">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>${preferences.salaryMin.toLocaleString()}</span>
                <span>${preferences.salaryMax.toLocaleString()}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="salary-min" className="text-sm">Minimum</Label>
                  <Input
                    id="salary-min"
                    type="number"
                    value={preferences.salaryMin}
                    onChange={(e) => setPreferences({...preferences, salaryMin: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="salary-max" className="text-sm">Maximum</Label>
                  <Input
                    id="salary-max"
                    type="number"
                    value={preferences.salaryMax}
                    onChange={(e) => setPreferences({...preferences, salaryMax: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Learning Settings */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChevronRight className="h-5 w-5" />
            Learning Settings
          </CardTitle>
          <CardDescription>
            Configure your learning preferences and study schedule
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Preferred Learning Platform</Label>
            <Select
              value={learning.platform}
              onValueChange={(value) => setLearning({...learning, platform: value})}
            >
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
            <Label>Weekly Study Hours: {learning.weeklyHours[0]} hours</Label>
            <Slider
              value={learning.weeklyHours}
              onValueChange={(value) => setLearning({...learning, weeklyHours: value})}
              max={40}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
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
            Notifications
          </CardTitle>
          <CardDescription>
            Manage your notification preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email-notifications">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive updates about your career progress
              </p>
            </div>
            <Switch
              id="email-notifications"
              checked={notifications.email}
              onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="roadmap-reminders">Roadmap Progress Reminders</Label>
              <p className="text-sm text-muted-foreground">
                Get reminded about upcoming learning milestones
              </p>
            </div>
            <Switch
              id="roadmap-reminders"
              checked={notifications.roadmapReminders}
              onCheckedChange={(checked) => setNotifications({...notifications, roadmapReminders: checked})}
            />
          </div>
        </CardContent>
      </Card>

      {/* Export & Privacy */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Export & Privacy
          </CardTitle>
          <CardDescription>
            Manage your data and privacy preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <Download className="h-5 w-5 text-primary" />
                <div>
                  <h4 className="font-medium">Export Career Report</h4>
                  <p className="text-sm text-muted-foreground">
                    Download your complete career analysis as PDF
                  </p>
                </div>
              </div>
              <Button onClick={handleExportReport}>Export PDF</Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <Trash2 className="h-5 w-5 text-destructive" />
                <div>
                  <h4 className="font-medium">Reset Profile Data</h4>
                  <p className="text-sm text-muted-foreground">
                    Clear all profile information and start fresh
                  </p>
                </div>
              </div>
              <Button variant="destructive" onClick={handleResetData}>
                Reset Data
              </Button>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="data-storage">Enable Data Storage</Label>
                <p className="text-sm text-muted-foreground">
                  Allow us to store your data for personalized recommendations
                </p>
              </div>
              <Switch
                id="data-storage"
                checked={privacy.dataStorage}
                onCheckedChange={(checked) => setPrivacy({...privacy, dataStorage: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="show-data">Show My Data</Label>
                <p className="text-sm text-muted-foreground">
                  Display what data we have stored about you
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPrivacy({...privacy, showData: !privacy.showData})}
              >
                {privacy.showData ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>

            {privacy.showData && (
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Stored Data Summary</h4>
                <div className="text-sm space-y-1">
                  <p><strong>Profile:</strong> Name, Email, Education</p>
                  <p><strong>Skills:</strong> {profile.skills.length} skills tracked</p>
                  <p><strong>Preferences:</strong> Career path, work type, salary range</p>
                  <p><strong>Learning:</strong> Platform preference, study hours</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;