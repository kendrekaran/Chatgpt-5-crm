"use client"

import { DollarSign, Download, Filter, Search, Calendar, TrendingUp, Users, CreditCard } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const payrollStats = [
  { title: "Total Payroll", value: "$156,750", change: "+8%", changeType: "positive", icon: DollarSign },
  { title: "Employees Paid", value: "124", change: "+2", changeType: "positive", icon: Users },
  { title: "Average Salary", value: "$4,250", change: "+3%", changeType: "positive", icon: TrendingUp },
  { title: "Processing Cost", value: "$2,340", change: "-5%", changeType: "negative", icon: CreditCard }
]

const payrollData = [
  {
    id: "PR001",
    employee: {
      name: "John Smith",
      avatar: "/placeholder.svg?height=32&width=32",
      id: "EMP001",
      department: "Engineering"
    },
    baseSalary: 5500,
    overtime: 450,
    bonuses: 200,
    deductions: 850,
    netPay: 5300,
    payDate: "2024-02-15",
    status: "Paid"
  },
  {
    id: "PR002",
    employee: {
      name: "Sarah Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
      id: "EMP002",
      department: "Design"
    },
    baseSalary: 4800,
    overtime: 0,
    bonuses: 300,
    deductions: 720,
    netPay: 4380,
    payDate: "2024-02-15",
    status: "Paid"
  },
  {
    id: "PR003",
    employee: {
      name: "Mike Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
      id: "EMP003",
      department: "Marketing"
    },
    baseSalary: 4200,
    overtime: 150,
    bonuses: 0,
    deductions: 630,
    netPay: 3720,
    payDate: "2024-02-15",
    status: "Processing"
  },
  {
    id: "PR004",
    employee: {
      name: "Emily Davis",
      avatar: "/placeholder.svg?height=32&width=32",
      id: "EMP004",
      department: "HR"
    },
    baseSalary: 3800,
    overtime: 200,
    bonuses: 150,
    deductions: 570,
    netPay: 3580,
    payDate: "2024-02-15",
    status: "Pending"
  }
]

export function PayrollsContent() {
  return (
    <div className="space-y-6 min-h-screen">
      {/* Payroll Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {payrollStats.map((stat, index) => (
          <Card key={index} className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                  <stat.icon className="w-4 h-4" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <span className={stat.changeType === 'positive' ? 'text-green-400' : 'text-red-400'}>{stat.change}</span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Payroll Table */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Payroll Records</CardTitle>
              <p className="text-sm text-muted-foreground">February 2024 payroll processing</p>
            </div>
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
                <Calendar className="w-4 h-4 mr-2" />
                Feb 2024
              </Button>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-muted-foreground">Employee</TableHead>
                <TableHead className="text-muted-foreground">Base Salary</TableHead>
                <TableHead className="text-muted-foreground">Overtime</TableHead>
                <TableHead className="text-muted-foreground">Bonuses</TableHead>
                <TableHead className="text-muted-foreground">Deductions</TableHead>
                <TableHead className="text-muted-foreground">Net Pay</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payrollData.map((record) => (
                <TableRow key={record.id} className="border-border">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={record.employee.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{record.employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{record.employee.name}</div>
                        <div className="text-xs text-muted-foreground">{record.employee.id} • {record.employee.department}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>${record.baseSalary.toLocaleString()}</TableCell>
                  <TableCell>${record.overtime.toLocaleString()}</TableCell>
                  <TableCell>${record.bonuses.toLocaleString()}</TableCell>
                  <TableCell className="text-red-400">-${record.deductions.toLocaleString()}</TableCell>
                  <TableCell className="font-semibold">${record.netPay.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={
                      record.status === 'Paid' ? 'bg-green-600 text-white' :
                      record.status === 'Processing' ? 'bg-amber-500 text-black' : 'bg-neutral-600 text-white'
                    }>
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        View
                      </Button>
                      {record.status !== 'Paid' && (
                        <Button size="sm">
                          Process
                        </Button>
                      )}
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
