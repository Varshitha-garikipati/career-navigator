import { TrendingUp, DollarSign, Calendar, Award, ExternalLink, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CareerRecommendations = () => {
  const careerPaths = [
    {
      id: "fullstack",
      title: "Full Stack Developer",
      match: 95,
      salaryRange: { min: 80000, max: 150000, currency: "$" },
      salaryRangeINR: { min: 800000, max: 2500000, currency: "₹" },
      demandOutlook: "Very High",
      timeToReady: "3-6 months",
      description: "Build end-to-end web applications using modern technologies",
      whyRecommended: [
        "Strong JavaScript and React skills (85% match)",
        "Experience with Node.js backend development",
        "Good problem-solving abilities",
        "Existing web development expertise"
      ],
      requiredSkills: [
        { skill: "Advanced React", current: 80, required: 90, status: "close" },
        { skill: "Node.js/Express", current: 70, required: 85, status: "develop" },
        { skill: "Database Design", current: 75, required: 85, status: "develop" },
        { skill: "System Design", current: 30, required: 75, status: "learn" },
        { skill: "Testing", current: 40, required: 80, status: "learn" }
      ],
      certifications: [
        "AWS Solutions Architect Associate",
        "React Developer Certification",
        "Node.js Certification"
      ]
    },
    {
      id: "frontend",
      title: "Senior Frontend Developer",
      match: 88,
      salaryRange: { min: 70000, max: 130000, currency: "$" },
      salaryRangeINR: { min: 700000, max: 2000000, currency: "₹" },
      demandOutlook: "High",
      timeToReady: "2-4 months",
      description: "Create exceptional user interfaces and experiences",
      whyRecommended: [
        "Excellent React and JavaScript skills",
        "Good understanding of UI/UX principles",
        "Strong problem-solving approach",
        "Experience with modern frontend tools"
      ],
      requiredSkills: [
        { skill: "Advanced React", current: 80, required: 95, status: "develop" },
        { skill: "TypeScript", current: 60, required: 85, status: "develop" },
        { skill: "UI/UX Design", current: 55, required: 75, status: "develop" },
        { skill: "Performance Optimization", current: 40, required: 80, status: "learn" },
        { skill: "Testing (Jest/Cypress)", current: 40, required: 85, status: "learn" }
      ],
      certifications: [
        "Google UX Design Certificate",
        "React Advanced Certification",
        "Web Performance Optimization"
      ]
    },
    {
      id: "devops",
      title: "DevOps Engineer",
      match: 65,
      salaryRange: { min: 90000, max: 160000, currency: "$" },
      salaryRangeINR: { min: 1200000, max: 3000000, currency: "₹" },
      demandOutlook: "Very High",
      timeToReady: "6-12 months",
      description: "Bridge development and operations with automation and cloud technologies",
      whyRecommended: [
        "Good foundation in Git and version control",
        "Some experience with cloud platforms",
        "Strong problem-solving skills",
        "Understanding of software development lifecycle"
      ],
      requiredSkills: [
        { skill: "AWS/Azure", current: 45, required: 85, status: "learn" },
        { skill: "Docker & Kubernetes", current: 55, required: 90, status: "learn" },
        { skill: "CI/CD Pipelines", current: 30, required: 85, status: "learn" },
        { skill: "Infrastructure as Code", current: 20, required: 80, status: "learn" },
        { skill: "Monitoring & Logging", current: 25, required: 75, status: "learn" }
      ],
      certifications: [
        "AWS Solutions Architect",
        "Kubernetes Administrator (CKA)",
        "Docker Certified Associate"
      ]
    }
  ];

  const getSkillStatus = (status: string) => {
    switch (status) {
      case "close":
        return { color: "text-success", icon: CheckCircle, text: "Close to target" };
      case "develop":
        return { color: "text-warning", icon: AlertCircle, text: "Needs development" };
      case "learn":
        return { color: "text-destructive", icon: AlertCircle, text: "Needs learning" };
      default:
        return { color: "text-muted-foreground", icon: AlertCircle, text: "Unknown" };
    }
  };

  const renderCareerPath = (career: any) => {
    return (
      <Card className="shadow-elevated">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl">{career.title}</CardTitle>
              <CardDescription className="mt-2">{career.description}</CardDescription>
            </div>
            <Badge className="bg-gradient-primary text-white">
              {career.match}% Match
            </Badge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <DollarSign className="h-5 w-5 mx-auto mb-1 text-success" />
              <div className="text-sm font-medium">
                {career.salaryRange.currency}{career.salaryRange.min/1000}k - {career.salaryRange.max/1000}k
              </div>
              <div className="text-xs text-muted-foreground">USD Annual</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <DollarSign className="h-5 w-5 mx-auto mb-1 text-success" />
              <div className="text-sm font-medium">
                {career.salaryRangeINR.currency}{career.salaryRangeINR.min/100000}L - {career.salaryRangeINR.max/100000}L
              </div>
              <div className="text-xs text-muted-foreground">INR Annual</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <TrendingUp className="h-5 w-5 mx-auto mb-1 text-primary" />
              <div className="text-sm font-medium">{career.demandOutlook}</div>
              <div className="text-xs text-muted-foreground">5-Year Outlook</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <Calendar className="h-5 w-5 mx-auto mb-1 text-accent" />
              <div className="text-sm font-medium">{career.timeToReady}</div>
              <div className="text-xs text-muted-foreground">Time to Ready</div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="why" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="why">Why This Fits</TabsTrigger>
              <TabsTrigger value="skills">Skill Gap</TabsTrigger>
              <TabsTrigger value="certifications">Certifications</TabsTrigger>
              <TabsTrigger value="roadmap">Action Plan</TabsTrigger>
            </TabsList>

            <TabsContent value="why" className="mt-4">
              <div className="space-y-3">
                <h4 className="font-medium">Why this career path is recommended for you:</h4>
                <ul className="space-y-2">
                  {career.whyRecommended.map((reason: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="skills" className="mt-4">
              <div className="space-y-4">
                <h4 className="font-medium">Skill Gap Analysis:</h4>
                {career.requiredSkills.map((skill: any, index: number) => {
                  const statusInfo = getSkillStatus(skill.status);
                  const StatusIcon = statusInfo.icon;
                  
                  return (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{skill.skill}</span>
                          <StatusIcon className={`h-4 w-4 ${statusInfo.color}`} />
                        </div>
                        <div className="text-sm">
                          <span className="font-medium">{skill.current}%</span>
                          <span className="text-muted-foreground"> / {skill.required}%</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <Progress value={skill.current} className="h-2" />
                        </div>
                        <div className="w-16 text-xs text-right">
                          {skill.required - skill.current > 0 ? `+${skill.required - skill.current}%` : "✓"}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="certifications" className="mt-4">
              <div className="space-y-3">
                <h4 className="font-medium">Recommended Certifications:</h4>
                <div className="grid grid-cols-1 gap-2">
                  {career.certifications.map((cert: string, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-primary" />
                        <span className="text-sm">{cert}</span>
                      </div>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Learn More
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="roadmap" className="mt-4">
              <div className="space-y-4">
                <h4 className="font-medium">3-Month Action Plan:</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-card">
                    <div className="h-6 w-6 rounded-full bg-primary text-white text-xs flex items-center justify-center flex-shrink-0">1</div>
                    <div>
                      <h5 className="font-medium text-sm">Month 1: Foundation Building</h5>
                      <p className="text-xs text-muted-foreground">Focus on strengthening your core skills and filling immediate gaps</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                    <div className="h-6 w-6 rounded-full bg-accent text-white text-xs flex items-center justify-center flex-shrink-0">2</div>
                    <div>
                      <h5 className="font-medium text-sm">Month 2: Advanced Learning</h5>
                      <p className="text-xs text-muted-foreground">Dive deep into specialized skills and start building projects</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                    <div className="h-6 w-6 rounded-full bg-success text-white text-xs flex items-center justify-center flex-shrink-0">3</div>
                    <div>
                      <h5 className="font-medium text-sm">Month 3: Certification & Portfolio</h5>
                      <p className="text-xs text-muted-foreground">Get certified and create a compelling portfolio of projects</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-3 mt-6">
            <Button className="bg-gradient-primary hover:opacity-90">
              Start This Path
            </Button>
            <Button variant="outline">
              Save for Later
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Career Recommendations</h1>
        <p className="text-muted-foreground">
          Personalized career paths based on your skills, interests, and market demand
        </p>
      </div>

      {/* Career Path Cards */}
      <div className="space-y-8">
        {careerPaths.map((career) => (
          <div key={career.id}>
            {renderCareerPath(career)}
          </div>
        ))}
      </div>

      {/* Market Insights */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Market Insights
          </CardTitle>
          <CardDescription>
            Current trends and future outlook in technology careers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Fastest Growing Tech Roles (2024)</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">AI/ML Engineer</span>
                  <Badge className="bg-success text-success-foreground text-xs">+34% growth</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">DevOps Engineer</span>
                  <Badge className="bg-success text-success-foreground text-xs">+25% growth</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Cloud Architect</span>
                  <Badge className="bg-success text-success-foreground text-xs">+23% growth</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Full Stack Developer</span>
                  <Badge className="bg-primary text-primary-foreground text-xs">+18% growth</Badge>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Key Skills in High Demand</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Cloud Computing</Badge>
                <Badge variant="secondary">Kubernetes</Badge>
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Python</Badge>
                <Badge variant="secondary">Machine Learning</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">System Design</Badge>
                <Badge variant="secondary">Microservices</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CareerRecommendations;