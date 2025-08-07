"use client"

import { Calendar, Clock, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const leaveStats = [
  { title: "Pending Requests", value: "8", change: "+2", changeType: "neutral" },
  { title: "Approved This Month", value: "24", change: "+5", changeType: "positive" },
  { title: "Total Leave Days", value: "156", change: "+12", changeType: "positive" },
  { title: "Available Balance", value: "892", change: "-24", changeType: "negative" }
]

const leaveRequests = [
  {
    id: "LR001",
    employee: {
      name: "John Smith",
      avatar: "/placeholder.svg?height=32&width=32",
      department: "Engineering"
    },
    type: "Annual Leave",
    startDate: "2024-02-15",
    endDate: "2024-02-19",
    days: 5,
    status: "Pending",
    reason: "Family vacation",
    appliedDate: "2024-02-01"
  },
  {
    id: "LR002",
    employee: {
      name: "Sarah Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
      department: "Design"
    },
    type: "Sick Leave",
    startDate: "2024-02-12",
    endDate: "2024-02-14",
    days: 3,
    status: "Approved",
    reason: "Medical appointment",
    appliedDate: "2024-02-10"
  },
  {
    id: "LR003",
    employee: {
      name: "Mike Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
      department: "Marketing"
    },
    type: "Personal Leave",
    startDate: "2024-02-20",
    endDate: "2024-02-22",
    days: 3,
    status: "Rejected",
    reason: "Personal matters",
    appliedDate: "2024-02-05"
  },
  {
    id: "LR004",
    employee: {
      name: "Emily Davis",
      avatar: "/placeholder.svg?height=32&width=32",
      department: "HR"
    },
    type: "Maternity Leave",
    startDate: "2024-03-01",
    endDate: "2024-05-30",
    days: 90,
    status: "Pending",
    reason: "Maternity leave",
    appliedDate: "2024-01-15"
  }
]

export function LeaveManagementContent() {
  return (
    <div className="space-y-6 min-h-screen">
      {/* Leave Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {leaveStats.map((stat, index) => (
          <Card key={index} className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <span className={stat.changeType === 'positive' ? 'text-green-400' : stat.changeType === 'negative' ? 'text-red-400' : 'text-muted-foreground'}>{stat.change}</span>
                <span className="text-muted-foreground">this month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Leave Requests Table */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Leave Requests</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                Filter
              </Button>
              <Button>
                Export Report
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-muted-foreground">Employee</TableHead>
                <TableHead className="text-muted-foreground">Leave Type</TableHead>
                <TableHead className="text-muted-foreground">Duration</TableHead>
                <TableHead className="text-muted-foreground">Days</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Applied Date</TableHead>
                <TableHead className="text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaveRequests.map((request) => (
                <TableRow key={request.id} className="border-border">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={request.employee.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{request.employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{request.employee.name}</div>
                        <div className="text-xs text-muted-foreground">{request.employee.department}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>{request.type}</div>
                    <div className="text-xs text-muted-foreground">{request.reason}</div>
                  </TableCell>
                  <TableCell>
                    <div>{request.startDate}</div>
                    <div className="text-xs text-muted-foreground">to {request.endDate}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{request.days} days</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={`flex items-center gap-1 ${request.status === 'Approved' ? 'bg-green-600 text-white' : request.status === 'Rejected' ? 'bg-red-500 text-white' : 'bg-amber-500 text-black'}`}
                    >
                      {request.status === 'Approved' && <CheckCircle className="w-3 h-3" />}
                      {request.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                      {request.status === 'Pending' && <AlertCircle className="w-3 h-3" />}
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {request.appliedDate}
                  </TableCell>
                  <TableCell>
                    {request.status === 'Pending' && (
                      <div className="flex items-center gap-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-500">
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="border-border text-red-400">
                          Reject
                        </Button>
                      </div>
                    )}
                    {request.status !== 'Pending' && (
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        View Details
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
