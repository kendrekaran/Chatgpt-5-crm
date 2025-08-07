"use client"

import { TrendingUp, TrendingDown, Target, Award, BarChart3, Users } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

const performanceMetrics = [
  { title: "Overall Score", value: "87%", change: "+5%", changeType: "positive" },
  { title: "Goals Completed", value: "24/30", change: "+3", changeType: "positive" },
  { title: "Team Efficiency", value: "92%", change: "-2%", changeType: "negative" },
  { title: "Client Satisfaction", value: "4.8/5", change: "+0.2", changeType: "positive" }
]

const monthlyPerformance = [
  { month: "Jan", score: 78, goals: 85, efficiency: 82 },
  { month: "Feb", score: 82, goals: 88, efficiency: 85 },
  { month: "Mar", score: 85, goals: 90, efficiency: 87 },
  { month: "Apr", score: 87, goals: 92, efficiency: 89 },
  { month: "May", score: 89, goals: 94, efficiency: 91 },
  { month: "Jun", score: 87, goals: 91, efficiency: 92 }
]

const teamPerformance = [
  {
    name: "John Smith",
    role: "UI/UX Designer",
    avatar: "/placeholder.svg?height=40&width=40",
    score: 94,
    goals: 28,
    totalGoals: 30,
    trend: "up"
  },
  {
    name: "Sarah Johnson",
    role: "Frontend Developer",
    avatar: "/placeholder.svg?height=40&width=40",
    score: 91,
    goals: 26,
    totalGoals: 30,
    trend: "up"
  },
  {
    name: "Mike Wilson",
    role: "Product Manager",
    avatar: "/placeholder.svg?height=40&width=40",
    score: 88,
    goals: 24,
    totalGoals: 28,
    trend: "down"
  },
  {
    name: "Emily Davis",
    role: "Data Analyst",
    avatar: "/placeholder.svg?height=40&width=40",
    score: 85,
    goals: 22,
    totalGoals: 26,
    trend: "up"
  }
]

export function PerformanceContent() {
  return (
    <div className="space-y-6 min-h-screen">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <Card key={index} className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{metric.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <span className={metric.changeType === 'positive' ? 'text-green-400' : 'text-red-400'}>
                  {metric.changeType === 'positive' ? <TrendingUp className="w-3 h-3 inline mr-1" /> : <TrendingDown className="w-3 h-3 inline mr-1" />}
                  {metric.change}
                </span>
                <span className="text-muted-foreground">this month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trend */}
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardHeader>
            <CardTitle>Performance Trend</CardTitle>
            <p className="text-sm text-muted-foreground">Monthly performance metrics over time</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--popover-foreground)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="var(--chart-1)" 
                  fill="url(#scoreGradient)"
                  strokeWidth={2}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Goals Progress */}
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardHeader>
            <CardTitle>Goals Progress</CardTitle>
            <p className="text-sm text-muted-foreground">Current month goal completion</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--popover-foreground)' }}
                />
                <Bar 
                  dataKey="goals" 
                  fill="url(#goalsGradient)"
                  radius={[4, 4, 0, 0]}
                />
                <defs>
                  <linearGradient id="goalsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-2)" />
                    <stop offset="100%" stopColor="var(--chart-3)" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Team Performance */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Team Performance</CardTitle>
              <p className="text-sm text-muted-foreground">Individual team member performance metrics</p>
            </div>
            <Button variant="outline" className="border-border text-muted-foreground">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {teamPerformance.map((member, index) => (
            <div key={index} className="p-4 rounded-lg border border-border bg-muted">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{member.name}</h4>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-lg font-bold">{member.score}%</div>
                    <div className="flex items-center gap-1">
                      {member.trend === 'up' ? (
                        <TrendingUp className="w-3 h-3 text-green-400" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-400" />
                      )}
                      <span className={`text-xs ${member.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                        {member.trend === 'up' ? '+2%' : '-1%'}
                      </span>
                    </div>
                  </div>
                  <Badge 
                    className={`${member.score >= 90 ? 'bg-green-600 text-white' : member.score >= 80 ? 'bg-amber-500 text-black' : 'bg-red-500 text-white'}`}
                  >
                    {member.score >= 90 ? 'Excellent' : member.score >= 80 ? 'Good' : 'Needs Improvement'}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Goals Completed</span>
                  <span>{member.goals}/{member.totalGoals}</span>
                </div>
                <Progress value={(member.goals / member.totalGoals) * 100} className="h-2" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
