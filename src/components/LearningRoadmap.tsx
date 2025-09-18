import { useState } from "react";
import { BookOpen, Clock, CheckCircle, Play, Calendar, ExternalLink, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LearningRoadmap = () => {
  const [selectedPath, setSelectedPath] = useState("fullstack");

  const learningPaths = {
    fullstack: {
      title: "Full Stack Developer Path",
      duration: "6 months",
      totalHours: 240,
      stages: [
        {
          id: 1,
          title: "Frontend Mastery",
          duration: "2 months",
          status: "in-progress",
          progress: 75,
          items: [
            {
              type: "course",
              title: "Advanced React Patterns",
              provider: "Udemy",
              duration: "12 hours",
              status: "completed",
              rating: 4.8,
              url: "#"
            },
            {
              type: "course",
              title: "TypeScript for React Developers",
              provider: "Coursera",
              duration: "8 hours",
              status: "in-progress",
              rating: 4.7,
              url: "#"
            },
            {
              type: "project",
              title: "Build a Task Management App",
              provider: "Self-paced",
              duration: "1 week",
              status: "not-started",
              rating: null,
              url: "#"
            },
            {
              type: "certification",
              title: "React Developer Certification",
              provider: "React Training",
              duration: "Assessment",
              status: "not-started",
              rating: null,
              url: "#"
            }
          ]
        },
        {
          id: 2,
          title: "Backend Development",
          duration: "2 months",
          status: "upcoming",
          progress: 0,
          items: [
            {
              type: "course",
              title: "Node.js Complete Course",
              provider: "NPTEL",
              duration: "16 hours",
              status: "not-started",
              rating: 4.6,
              url: "#"
            },
            {
              type: "course",
              title: "Database Design & Optimization",
              provider: "Coursera",
              duration: "10 hours",
              status: "not-started",
              rating: 4.9,
              url: "#"
            },
            {
              type: "project",
              title: "RESTful API Development",
              provider: "Self-paced",
              duration: "2 weeks",
              status: "not-started",
              rating: null,
              url: "#"
            },
            {
              type: "internship",
              title: "Backend Development Internship",
              provider: "Various Companies",
              duration: "2-3 months",
              status: "not-started",
              rating: null,
              url: "#"
            }
          ]
        },
        {
          id: 3,
          title: "DevOps & Deployment",
          duration: "1.5 months",
          status: "upcoming",
          progress: 0,
          items: [
            {
              type: "course",
              title: "AWS Solutions Architect",
              provider: "AWS Training",
              duration: "20 hours",
              status: "not-started",
              rating: 4.8,
              url: "#"
            },
            {
              type: "course",
              title: "Docker & Kubernetes Fundamentals",
              provider: "Udemy",
              duration: "14 hours",
              status: "not-started",
              rating: 4.7,
              url: "#"
            },
            {
              type: "project",
              title: "Deploy Full Stack Application",
              provider: "Self-paced",
              duration: "1 week",
              status: "not-started",
              rating: null,
              url: "#"
            }
          ]
        },
        {
          id: 4,
          title: "Portfolio & Job Prep",
          duration: "0.5 months",
          status: "upcoming",
          progress: 0,
          items: [
            {
              type: "project",
              title: "Portfolio Website Development",
              provider: "Self-paced",
              duration: "1 week",
              status: "not-started",
              rating: null,
              url: "#"
            },
            {
              type: "course",
              title: "Technical Interview Preparation",
              provider: "LeetCode",
              duration: "Ongoing",
              status: "not-started",
              rating: 4.5,
              url: "#"
            },
            {
              type: "course",
              title: "System Design Fundamentals",
              provider: "Coursera",
              duration: "12 hours",
              status: "not-started",
              rating: 4.9,
              url: "#"
            }
          ]
        }
      ]
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-success";
      case "in-progress":
        return "text-primary";
      case "upcoming":
        return "text-muted-foreground";
      case "not-started":
        return "text-muted-foreground";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success text-success-foreground">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-primary text-primary-foreground">In Progress</Badge>;
      case "upcoming":
        return <Badge variant="outline">Upcoming</Badge>;
      case "not-started":
        return <Badge variant="secondary">Not Started</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="h-4 w-4" />;
      case "project":
        return <Play className="h-4 w-4" />;
      case "certification":
        return <CheckCircle className="h-4 w-4" />;
      case "internship":
        return <Calendar className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const currentPath = learningPaths[selectedPath as keyof typeof learningPaths];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Learning Roadmap</h1>
        <p className="text-muted-foreground">
          Your personalized learning journey with timeline and progress tracking
        </p>
      </div>

      {/* Path Overview */}
      <Card className="shadow-elevated bg-gradient-card">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl">{currentPath.title}</CardTitle>
              <CardDescription className="mt-2">
                Complete learning path with courses, projects, and certifications
              </CardDescription>
            </div>
            <Badge className="bg-gradient-primary text-white">Recommended</Badge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            <div className="text-center p-3 rounded-lg bg-white/50">
              <Clock className="h-5 w-5 mx-auto mb-1 text-primary" />
              <div className="text-sm font-medium">{currentPath.duration}</div>
              <div className="text-xs text-muted-foreground">Total Duration</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-white/50">
              <BookOpen className="h-5 w-5 mx-auto mb-1 text-accent" />
              <div className="text-sm font-medium">{currentPath.totalHours} hours</div>
              <div className="text-xs text-muted-foreground">Learning Time</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-white/50">
              <CheckCircle className="h-5 w-5 mx-auto mb-1 text-success" />
              <div className="text-sm font-medium">75% Complete</div>
              <div className="text-xs text-muted-foreground">Overall Progress</div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Learning Timeline */}
      <div className="space-y-6">
        {currentPath.stages.map((stage, index) => (
          <Card key={stage.id} className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                    stage.status === "completed" ? "bg-success border-success text-white" :
                    stage.status === "in-progress" ? "bg-primary border-primary text-white" :
                    "bg-secondary border-border text-muted-foreground"
                  }`}>
                    {stage.status === "completed" ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <span className="text-sm font-medium">{stage.id}</span>
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{stage.title}</CardTitle>
                    <CardDescription>Duration: {stage.duration}</CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  {getStatusBadge(stage.status)}
                  <div className="mt-2 text-sm text-muted-foreground">
                    {stage.progress}% Complete
                  </div>
                </div>
              </div>
              {stage.progress > 0 && (
                <Progress value={stage.progress} className="mt-4" />
              )}
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {stage.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        item.status === "completed" ? "bg-success/10 text-success" :
                        item.status === "in-progress" ? "bg-primary/10 text-primary" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {getTypeIcon(item.type)}
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{item.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-muted-foreground">{item.provider}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{item.duration}</span>
                          {item.rating && (
                            <>
                              <span className="text-xs text-muted-foreground">•</span>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                <span className="text-xs font-medium">{item.rating}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(item.status)}
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Start
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Learning Resources */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Recommended Learning Platforms
          </CardTitle>
          <CardDescription>
            Popular platforms for each type of learning resource
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="courses" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="courses">Courses</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="certifications">Certifications</TabsTrigger>
              <TabsTrigger value="internships">Internships</TabsTrigger>
            </TabsList>

            <TabsContent value="courses" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { name: "Coursera", description: "University-level courses", rating: 4.8 },
                  { name: "Udemy", description: "Practical skill courses", rating: 4.6 },
                  { name: "NPTEL", description: "Free Indian academic courses", rating: 4.7 }
                ].map((platform, index) => (
                  <div key={index} className="p-4 rounded-lg bg-gradient-card border">
                    <h4 className="font-medium">{platform.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{platform.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{platform.rating}</span>
                      </div>
                      <Button variant="outline" size="sm">Visit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="projects" className="mt-4">
              <div className="space-y-3">
                <h4 className="font-medium">Project Ideas by Skill Level:</h4>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <h5 className="font-medium text-sm">Beginner Projects</h5>
                    <p className="text-xs text-muted-foreground">Todo App, Calculator, Weather App</p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <h5 className="font-medium text-sm">Intermediate Projects</h5>
                    <p className="text-xs text-muted-foreground">E-commerce Store, Blog Platform, Chat Application</p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <h5 className="font-medium text-sm">Advanced Projects</h5>
                    <p className="text-xs text-muted-foreground">Social Media Platform, Microservices Architecture, Real-time Analytics Dashboard</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="certifications" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "AWS Solutions Architect", provider: "Amazon", validity: "3 years" },
                  { name: "React Developer Certification", provider: "React Training", validity: "2 years" },
                  { name: "Google Cloud Professional", provider: "Google", validity: "2 years" },
                  { name: "Microsoft Azure Fundamentals", provider: "Microsoft", validity: "Lifetime" }
                ].map((cert, index) => (
                  <div key={index} className="p-4 rounded-lg bg-gradient-card border">
                    <h4 className="font-medium text-sm">{cert.name}</h4>
                    <p className="text-xs text-muted-foreground">{cert.provider}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">Valid: {cert.validity}</span>
                      <Button variant="outline" size="sm">Learn More</Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="internships" className="mt-4">
              <div className="space-y-3">
                <h4 className="font-medium">Where to Find Internships:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: "Internshala", type: "General Internships", url: "#" },
                    { name: "AngelList", type: "Startup Internships", url: "#" },
                    { name: "LinkedIn", type: "Professional Network", url: "#" },
                    { name: "GitHub Jobs", type: "Tech-focused", url: "#" }
                  ].map((platform, index) => (
                    <div key={index} className="p-4 rounded-lg bg-secondary/50 border">
                      <h4 className="font-medium text-sm">{platform.name}</h4>
                      <p className="text-xs text-muted-foreground">{platform.type}</p>
                      <Button variant="outline" size="sm" className="mt-2">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Visit
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default LearningRoadmap;