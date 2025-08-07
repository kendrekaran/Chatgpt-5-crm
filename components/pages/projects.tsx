"use client"

import { Plus, Search, Filter, MoreHorizontal, Calendar, Users, Clock } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"

const projects = [
  {
    id: 1,
    name: "CRM Dashboard Redesign",
    description: "Complete redesign of the customer relationship management dashboard",
    status: "In Progress",
    priority: "High",
    progress: 75,
    dueDate: "2024-02-15",
    team: [
      { name: "John Smith", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Sarah Johnson", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Mike Wilson", avatar: "/placeholder.svg?height=32&width=32" }
    ],
    budget: "$25,000",
    spent: "$18,750"
  },
  {
    id: 2,
    name: "Mobile App Development",
    description: "Native mobile application for iOS and Android platforms",
    status: "Planning",
    priority: "Medium",
    progress: 25,
    dueDate: "2024-03-30",
    team: [
      { name: "Emily Davis", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Alex Chen", avatar: "/placeholder.svg?height=32&width=32" }
    ],
    budget: "$45,000",
    spent: "$11,250"
  },
  {
    id: 3,
    name: "API Integration",
    description: "Third-party API integration for payment processing",
    status: "Completed",
    priority: "High",
    progress: 100,
    dueDate: "2024-01-20",
    team: [
      { name: "David Brown", avatar: "/placeholder.svg?height=32&width=32" },
      { name: "Lisa Wang", avatar: "/placeholder.svg?height=32&width=32" }
    ],
    budget: "$15,000",
    spent: "$14,200"
  },
  {
    id: 4,
    name: "Database Optimization",
    description: "Performance optimization and database restructuring",
    status: "On Hold",
    priority: "Low",
    progress: 40,
    dueDate: "2024-04-15",
    team: [
      { name: "Tom Anderson", avatar: "/placeholder.svg?height=32&width=32" }
    ],
    budget: "$12,000",
    spent: "$4,800"
  }
]

const projectStats = [
  { title: "Total Projects", value: "24", change: "+3", changeType: "positive" },
  { title: "Active Projects", value: "12", change: "+2", changeType: "positive" },
  { title: "Completed", value: "8", change: "+1", changeType: "positive" },
  { title: "On Hold", value: "4", change: "-1", changeType: "negative" }
]

export function ProjectsContent() {
  return (
    <div className="space-y-6 min-h-screen">
      {/* Project Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {projectStats.map((stat, index) => (
          <Card key={index} className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <span className={stat.changeType === 'positive' ? 'text-green-400' : 'text-red-400'}>{stat.change}</span>
                <span className="text-muted-foreground">this month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Projects Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">All Projects</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search projects..." 
              className="pl-10 w-64 border-border bg-muted text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <Button variant="outline" size="sm" className="border-border text-muted-foreground">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="mb-2">{project.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4 mt-4">
                <Badge className={
                  project.status === 'Completed' ? 'bg-green-600 text-white' :
                  project.status === 'In Progress' ? 'bg-blue-600 text-white' :
                  project.status === 'Planning' ? 'bg-amber-500 text-black' : 'bg-neutral-600 text-white'
                }>
                  {project.status}
                </Badge>
                <Badge 
                  variant="outline"
                  className={`border-border ${project.priority === 'High' ? 'text-red-400' : project.priority === 'Medium' ? 'text-amber-400' : 'text-muted-foreground'}`}
                >
                  {project.priority} Priority
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Progress</span>
                  <span className="text-sm">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Due: {project.dueDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{project.spent} / {project.budget}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {project.team.map((member, index) => (
                    <Avatar key={index} className="w-8 h-8 border-2 border-border">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{project.team.length} members</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
