import { useState } from "react";
import { Target, Code, Users, Briefcase, Plus, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

  const getSkillLevelText = (level: number) => {
    if (level >= 80) return "Expert";
    if (level >= 60) return "Advanced";
    if (level >= 40) return "Intermediate";
    return "Beginner";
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Technical Skills */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Code className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold">Technical Skills</h2>
          </div>
          <div className="space-y-2">
            {skills.technical.map((skill) => (
              <div key={skill.name} className="text-sm">
                <span className="font-medium">{skill.name}</span>: {getSkillLevelText(skill.level)} ({skill.level}%)
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Add Technical Skill
          </Button>
        </div>

        {/* Soft Skills */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold">Soft Skills</h2>
          </div>
          <div className="space-y-2">
            {skills.soft.map((skill) => (
              <div key={skill.name} className="text-sm">
                <span className="font-medium">{skill.name}</span>: {getSkillLevelText(skill.level)} ({skill.level}%)
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Add Soft Skill
          </Button>
        </div>

        {/* Domain Skills */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="h-5 w-5 text-warning" />
            <h2 className="text-xl font-semibold">Domain Skills</h2>
          </div>
          <div className="space-y-2">
            {skills.domain.map((skill) => (
              <div key={skill.name} className="text-sm">
                <span className="font-medium">{skill.name}</span>: {getSkillLevelText(skill.level)} ({skill.level}%)
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Add Domain Skill
          </Button>
        </div>
      </div>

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