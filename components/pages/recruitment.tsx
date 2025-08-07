"use client"

import { UserPlus, Search, Filter, Calendar, MapPin, Clock, Eye, CheckCircle, XCircle } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"

const recruitmentStats = [
  { title: "Open Positions", value: "12", change: "+3", changeType: "positive" },
  { title: "Applications", value: "89", change: "+15", changeType: "positive" },
  { title: "Interviews Scheduled", value: "24", change: "+8", changeType: "positive" },
  { title: "Offers Extended", value: "6", change: "+2", changeType: "positive" }
]

const jobOpenings = [
  {
    id: "JOB001",
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    applications: 23,
    posted: "2024-02-01",
    status: "Active"
  },
  {
    id: "JOB002",
    title: "UX/UI Designer",
    department: "Design",
    location: "New York",
    type: "Full-time",
    applications: 18,
    posted: "2024-02-05",
    status: "Active"
  },
  {
    id: "JOB003",
    title: "Product Manager",
    department: "Product",
    location: "San Francisco",
    type: "Full-time",
    applications: 31,
    posted: "2024-01-28",
    status: "Closed"
  },
  {
    id: "JOB004",
    title: "Data Analyst",
    department: "Analytics",
    location: "Remote",
    type: "Contract",
    applications: 17,
    posted: "2024-02-08",
    status: "Active"
  }
]

const candidates = [
  {
    id: "CAN001",
    name: "Alice Cooper",
    email: "alice.cooper@email.com",
    position: "Senior Frontend Developer",
    avatar: "/placeholder.svg?height=40&width=40",
    experience: "5 years",
    status: "Interview",
    stage: "Technical Round",
    score: 85,
    appliedDate: "2024-02-10"
  },
  {
    id: "CAN002",
    name: "Bob Johnson",
    email: "bob.johnson@email.com",
    position: "UX/UI Designer",
    avatar: "/placeholder.svg?height=40&width=40",
    experience: "3 years",
    status: "Review",
    stage: "Portfolio Review",
    score: 78,
    appliedDate: "2024-02-12"
  },
  {
    id: "CAN003",
    name: "Carol Williams",
    email: "carol.williams@email.com",
    position: "Product Manager",
    avatar: "/placeholder.svg?height=40&width=40",
    experience: "7 years",
    status: "Offer",
    stage: "Final Decision",
    score: 92,
    appliedDate: "2024-02-08"
  },
  {
    id: "CAN004",
    name: "David Brown",
    email: "david.brown@email.com",
    position: "Data Analyst",
    avatar: "/placeholder.svg?height=40&width=40",
    experience: "4 years",
    status: "Rejected",
    stage: "Initial Screening",
    score: 65,
    appliedDate: "2024-02-14"
  }
]

export function RecruitmentContent() {
  return (
    <div className="space-y-6 min-h-screen">
      {/* Recruitment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {recruitmentStats.map((stat, index) => (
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Job Openings */}
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Job Openings</CardTitle>
              <Button>
                <UserPlus className="w-4 h-4 mr-2" />
                Post Job
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {jobOpenings.map((job) => (
              <div key={job.id} className="p-4 rounded-lg border border-border bg-muted">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium mb-1">{job.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{job.department}</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </div>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <Badge 
                    className={job.status === 'Active' ? 'bg-green-600 text-white' : 'bg-neutral-600 text-white'}
                  >
                    {job.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span>{job.applications} applications</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Posted {job.posted}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Candidates */}
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Candidates</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search..." 
                  className="pl-10 w-48 border-border bg-muted text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="p-4 rounded-lg border border-border bg-muted">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={candidate.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{candidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{candidate.name}</h4>
                        <p className="text-sm text-muted-foreground">{candidate.position}</p>
                        <p className="text-xs text-muted-foreground">{candidate.experience} experience</p>
                      </div>
                      <Badge 
                        className={
                          candidate.status === 'Offer' ? 'bg-green-600 text-white' : 
                          candidate.status === 'Interview' ? 'bg-blue-600 text-white' :
                          candidate.status === 'Review' ? 'bg-amber-500 text-black' : 'bg-red-500 text-white'
                        }
                      >
                        {candidate.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{candidate.stage}</span>
                    <span>{candidate.score}%</span>
                  </div>
                  <Progress value={candidate.score} className="h-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Applied {candidate.appliedDate}</span>
                    <div className="flex items-center gap-2">
                      {candidate.status === 'Interview' && (
                        <>
                          <Button size="sm" className="bg-green-600 hover:bg-green-500">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Accept
                          </Button>
                          <Button size="sm" variant="outline" className="border-border text-red-400">
                            <XCircle className="w-3 h-3 mr-1" />
                            Reject
                          </Button>
                        </>
                      )}
                      {candidate.status !== 'Interview' && (
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
