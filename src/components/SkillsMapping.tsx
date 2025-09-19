import { useState } from "react";
import { Target, Code, Users, Briefcase, Plus, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SkillsMapping = () => {
  const [skills] = useState({
    technical: [
      { name: "JavaScript", level: 85, category: "Programming Languages" },
      { name: "React", level: 80, category: "Frontend Frameworks" },
      { name: "Node.js", level: 70, category: "Backend Technologies" },
      { name: "Python", level: 65, category: "Programming Languages" },
      { name: "SQL", level: 75, category: "Databases" },
      { name: "Git", level: 90, category: "Developer Tools" },
      { name: "AWS", level: 45, category: "Cloud Platforms" },
      { name: "Docker", level: 55, category: "DevOps" },
    ],
    soft: [
      { name: "Communication", level: 88, category: "Interpersonal" },
      { name: "Problem Solving", level: 92, category: "Analytical" },
      { name: "Leadership", level: 65, category: "Management" },
      { name: "Teamwork", level: 85, category: "Collaboration" },
      { name: "Time Management", level: 78, category: "Organization" },
      { name: "Adaptability", level: 82, category: "Personal" },
    ],
    domain: [
      { name: "Web Development", level: 85, category: "Technology" },
      { name: "Data Analysis", level: 60, category: "Analytics" },
      { name: "UI/UX Design", level: 55, category: "Design" },
      { name: "Project Management", level: 50, category: "Management" },
      { name: "Digital Marketing", level: 40, category: "Marketing" },
    ]
  });

  const getSkillLevelColor = (level: number) => {
    if (level >= 80) return "bg-skill-expert";
    if (level >= 60) return "bg-skill-advanced";
    if (level >= 40) return "bg-skill-intermediate";
    return "bg-skill-beginner";
  };

  const getProgressColor = (level: number) => {
    if (level >= 80) return "[&>div]:bg-skill-expert";
    if (level >= 60) return "[&>div]:bg-skill-advanced";
    if (level >= 40) return "[&>div]:bg-skill-intermediate";
    return "[&>div]:bg-skill-beginner";
  };

  const getSkillLevelText = (level: number) => {
    if (level >= 80) return "Expert";
    if (level >= 60) return "Advanced";
    if (level >= 40) return "Intermediate";
    return "Beginner";
  };

  const renderSkillCategory = (categorySkills: any[], icon: any, title: string, description: string) => {
    const Icon = icon;
    
    return (
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Icon className="h-5 w-5" />
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {categorySkills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{skill.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {skill.category}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{skill.level}%</span>
                    <Badge 
                      className={`text-xs ${getSkillLevelColor(skill.level)} text-white`}
                    >
                      {getSkillLevelText(skill.level)}
                    </Badge>
                  </div>
                </div>
                <Progress 
                  value={skill.level} 
                  className={`h-2 ${getProgressColor(skill.level)}`}
                />
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Add New Skill
          </Button>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Skills Mapping</h1>
        <p className="text-muted-foreground">
          Track and categorize your skills across different domains
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Code className="h-5 w-5 text-primary" />
              <div>
                <div className="text-2xl font-bold">{skills.technical.length}</div>
                <p className="text-sm text-muted-foreground">Technical Skills</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-accent" />
              <div>
                <div className="text-2xl font-bold">{skills.soft.length}</div>
                <p className="text-sm text-muted-foreground">Soft Skills</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-warning" />
              <div>
                <div className="text-2xl font-bold">{skills.domain.length}</div>
                <p className="text-sm text-muted-foreground">Domain Skills</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-success" />
              <div>
                <div className="text-2xl font-bold">
                  {[...skills.technical, ...skills.soft, ...skills.domain]
                    .filter(skill => skill.level >= 80).length}
                </div>
                <p className="text-sm text-muted-foreground">Expert Level</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skills Categories */}
      <Tabs defaultValue="technical" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="technical" className="flex items-center gap-2">
            <Code className="h-4 w-4" />
            Technical
          </TabsTrigger>
          <TabsTrigger value="soft" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Soft Skills
          </TabsTrigger>
          <TabsTrigger value="domain" className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            Domain Specific
          </TabsTrigger>
        </TabsList>

        <TabsContent value="technical" className="mt-6">
          {renderSkillCategory(
            skills.technical,
            Code,
            "Technical Skills",
            "Programming languages, frameworks, and technical tools"
          )}
        </TabsContent>

        <TabsContent value="soft" className="mt-6">
          {renderSkillCategory(
            skills.soft,
            Users,
            "Soft Skills",
            "Interpersonal and professional competencies"
          )}
        </TabsContent>

        <TabsContent value="domain" className="mt-6">
          {renderSkillCategory(
            skills.domain,
            Briefcase,
            "Domain Specific Skills",
            "Industry and field-specific expertise"
          )}
        </TabsContent>
      </Tabs>

      {/* Skill Development Recommendations */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Skill Development Recommendations
          </CardTitle>
          <CardDescription>
            Areas where you can focus to advance your career
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-gradient-card border">
              <h4 className="font-medium mb-2">Priority Skills to Develop</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Cloud Computing (AWS/Azure)</span>
                  <Badge variant="outline" className="text-xs">High Priority</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Machine Learning</span>
                  <Badge variant="outline" className="text-xs">Medium Priority</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">System Design</span>
                  <Badge variant="outline" className="text-xs">High Priority</Badge>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/50 border">
              <h4 className="font-medium mb-2">Strengths to Leverage</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Problem Solving</span>
                  <Badge className="text-xs bg-success text-success-foreground">Expert</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Git & Version Control</span>
                  <Badge className="text-xs bg-success text-success-foreground">Expert</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Communication</span>
                  <Badge className="text-xs bg-success text-success-foreground">Expert</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SkillsMapping;