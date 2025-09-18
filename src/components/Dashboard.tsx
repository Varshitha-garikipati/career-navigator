import { useState } from "react";
import { 
  User, 
  Target, 
  TrendingUp, 
  BookOpen, 
  Award, 
  BarChart3,
  GraduationCap,
  Briefcase,
  Settings as SettingsIcon,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import ProfileSetup from "./ProfileSetup";
import SkillsMapping from "./SkillsMapping";
import CareerRecommendations from "./CareerRecommendations";
import LearningRoadmap from "./LearningRoadmap";
import Settings from "./Settings";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "profile", label: "Profile Setup", icon: User },
    { id: "skills", label: "Skills Mapping", icon: Target },
    { id: "careers", label: "Career Paths", icon: TrendingUp },
    { id: "roadmap", label: "Learning Roadmap", icon: BookOpen },
    { id: "achievements", label: "Achievements", icon: Award },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileSetup />;
      case "skills":
        return <SkillsMapping />;
      case "careers":
        return <CareerRecommendations />;
      case "roadmap":
        return <LearningRoadmap />;
      case "settings":
        return <Settings />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-sm">
        <div className="flex h-16 items-center px-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="mr-4"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-semibold">Career Advisor</h1>
          </div>
          <div className="ml-auto">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setActiveTab("settings")}
            >
              <SettingsIcon className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav 
          className={`${
            sidebarOpen ? "w-64" : "w-16"
          } transition-all duration-300 border-r bg-card h-[calc(100vh-4rem)] sticky top-16`}
        >
          <div className="p-4">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "default" : "ghost"}
                  className={`w-full justify-start mb-2 ${
                    !sidebarOpen && "px-3"
                  }`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon className="h-5 w-5" />
                  {sidebarOpen && <span className="ml-3">{item.label}</span>}
                </Button>
              );
            })}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

const DashboardHome = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Hero */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-hero p-8 text-white">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Welcome to Your Career Journey</h2>
          <p className="text-lg opacity-90 mb-6">
            Discover your potential, map your skills, and build the career of your dreams.
          </p>
          <div className="flex gap-4">
            <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
              <User className="h-4 w-4 mr-2" />
              Complete Profile
            </Button>
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
              <Target className="h-4 w-4 mr-2" />
              Assess Skills
            </Button>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Profile Completion</CardTitle>
            <div className="text-2xl font-bold">75%</div>
          </CardHeader>
          <CardContent className="pt-0">
            <Progress value={75} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Complete your profile to get better recommendations</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Skills Mapped</CardTitle>
            <div className="text-2xl font-bold">12</div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex gap-2">
              <Badge variant="secondary" className="text-xs">Technical</Badge>
              <Badge variant="outline" className="text-xs">Soft Skills</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Career Matches</CardTitle>
            <div className="text-2xl font-bold">3</div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-xs text-muted-foreground">
              Based on your skills and interests
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Learning Progress</CardTitle>
            <div className="text-2xl font-bold">45%</div>
          </CardHeader>
          <CardContent className="pt-0">
            <Progress value={45} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Keep going! You're doing great</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recommended Career Paths
            </CardTitle>
            <CardDescription>Based on your current skills and interests</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-card">
              <div>
                <h4 className="font-medium">Full Stack Developer</h4>
                <p className="text-sm text-muted-foreground">95% match</p>
              </div>
              <Badge className="bg-success text-success-foreground">Recommended</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <div>
                <h4 className="font-medium">Data Scientist</h4>
                <p className="text-sm text-muted-foreground">78% match</p>
              </div>
              <Badge variant="outline">Potential</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Next Learning Steps
            </CardTitle>
            <CardDescription>Continue building your skills</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium text-sm">Complete React Advanced Course</h4>
                <p className="text-xs text-muted-foreground">2 weeks remaining</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
                <Award className="h-4 w-4 text-accent" />
              </div>
              <div>
                <h4 className="font-medium text-sm">AWS Certification Prep</h4>
                <p className="text-xs text-muted-foreground">Starting next month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;