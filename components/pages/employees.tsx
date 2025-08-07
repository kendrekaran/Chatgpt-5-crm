"use client"

import { Users, UserPlus, Search, Filter, Download, Eye, MoreHorizontal, Mail, Phone } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const employeeStats = [
  { title: "Total Employees", value: "124", change: "+8", changeType: "positive" },
  { title: "Active", value: "118", change: "+5", changeType: "positive" },
  { title: "On Leave", value: "4", change: "+1", changeType: "neutral" },
  { title: "New This Month", value: "6", change: "+2", changeType: "positive" }
]

const employees = [
  {
    id: "EMP001",
    name: "John Smith",
    email: "john.smith@company.com",
    phone: "+1 (555) 123-4567",
    role: "Senior UI/UX Designer",
    department: "Design",
    status: "Active",
    joinDate: "2022-03-15",
    avatar: "/placeholder.svg?height=40&width=40",
    salary: "$75,000"
  },
  {
    id: "EMP002",
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    phone: "+1 (555) 234-5678",
    role: "Frontend Developer",
    department: "Engineering",
    status: "Active",
    joinDate: "2021-08-22",
    avatar: "/placeholder.svg?height=40&width=40",
    salary: "$68,000"
  },
  {
    id: "EMP003",
    name: "Mike Wilson",
    email: "mike.wilson@company.com",
    phone: "+1 (555) 345-6789",
    role: "Product Manager",
    department: "Product",
    status: "On Leave",
    joinDate: "2020-11-10",
    avatar: "/placeholder.svg?height=40&width=40",
    salary: "$85,000"
  },
  {
    id: "EMP004",
    name: "Emily Davis",
    email: "emily.davis@company.com",
    phone: "+1 (555) 456-7890",
    role: "Data Analyst",
    department: "Analytics",
    status: "Active",
    joinDate: "2023-01-18",
    avatar: "/placeholder.svg?height=40&width=40",
    salary: "$62,000"
  },
  {
    id: "EMP005",
    name: "Alex Chen",
    email: "alex.chen@company.com",
    phone: "+1 (555) 567-8901",
    role: "DevOps Engineer",
    department: "Engineering",
    status: "Active",
    joinDate: "2022-07-05",
    avatar: "/placeholder.svg?height=40&width=40",
    salary: "$78,000"
  }
]

export function EmployeesContent() {
  return (
    <div className="space-y-6">
      {/* Employee Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {employeeStats.map((stat, index) => (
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

      {/* Employees Table */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Employees</CardTitle>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search employees..." 
                  className="pl-10 w-64 border-border bg-muted text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button>
                <UserPlus className="w-4 h-4 mr-2" />
                Add Employee
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-muted-foreground">Employee</TableHead>
                <TableHead className="text-muted-foreground">Contact</TableHead>
                <TableHead className="text-muted-foreground">Role</TableHead>
                <TableHead className="text-muted-foreground">Department</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Join Date</TableHead>
                <TableHead className="text-muted-foreground">Salary</TableHead>
                <TableHead className="text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id} className="border-border">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-xs text-muted-foreground">{employee.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-3 h-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{employee.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-3 h-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{employee.phone}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{employee.role}</TableCell>
                  <TableCell className="text-muted-foreground">{employee.department}</TableCell>
                  <TableCell>
                    <Badge className={
                      employee.status === 'Active' ? 'bg-green-600 text-white' :
                      employee.status === 'On Leave' ? 'bg-amber-500 text-black' : 'bg-neutral-600 text-white'
                    }>
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{employee.joinDate}</TableCell>
                  <TableCell className="font-medium">{employee.salary}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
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
