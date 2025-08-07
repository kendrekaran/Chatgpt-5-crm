"use client"

import { BarChart3, ChevronDown, Download, Eye, MoreHorizontal, Search, TrendingUp } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

const kpiData = [
  {
    title: "Payrolls Cost",
    value: "$16,500",
    change: "+29%",
    changeType: "positive",
    subtitle: "Last Month"
  },
  {
    title: "Total Expense",
    value: "$3,512",
    change: "+0%",
    changeType: "neutral",
    subtitle: "Last Month"
  },
  {
    title: "Pending Payments",
    value: "$3,762",
    change: "-29%",
    changeType: "negative",
    subtitle: "Employees"
  },
  {
    title: "Total Payrolls",
    value: "120",
    change: "+10",
    changeType: "positive",
    subtitle: "New Employees"
  }
]

const salesData = [
  { month: "01", revenue: 1200 },
  { month: "02", revenue: 1800 },
  { month: "03", revenue: 1400 },
  { month: "04", revenue: 2200 },
  { month: "05", revenue: 2800 },
  { month: "06", revenue: 2400 },
  { month: "07", revenue: 1600 },
  { month: "08", revenue: 3200 },
  { month: "09", revenue: 2600 },
  { month: "10", revenue: 1800 },
  { month: "11", revenue: 2400 },
  { month: "12", revenue: 3000 },
]

const emailData = [
  { year: "2019", clickThrough: 300000, openRate: 250000 },
  { year: "2020", clickThrough: 350000, openRate: 280000 },
  { year: "2021", clickThrough: 420000, openRate: 350000 },
  { year: "2022", clickThrough: 380000, openRate: 320000 },
  { year: "2023", clickThrough: 450000, openRate: 380000 },
  { year: "2024", clickThrough: 421876, openRate: 360000 },
  { year: "2025", clickThrough: 380000, openRate: 320000 },
]

const employees = [
  {
    id: "MRU68129",
    name: "John Smith",
    email: "johnsmith@mail.com",
    role: "Sr UI UX Designer",
    department: "Team Projects",
    status: "Full Time",
    avatar: "/placeholder.svg?height=32&width=32"
  },
  {
    id: "MRU68130",
    name: "Sarah Johnson",
    email: "sarah.johnson@mail.com",
    role: "Frontend Developer",
    department: "Development",
    status: "Freelance",
    avatar: "/placeholder.svg?height=32&width=32"
  },
  {
    id: "MRU68131",
    name: "Mike Wilson",
    email: "mike.wilson@mail.com",
    role: "Product Manager",
    department: "Product",
    status: "Full Time",
    avatar: "/placeholder.svg?height=32&width=32"
  },
  {
    id: "MRU68132",
    name: "Emily Davis",
    email: "emily.davis@mail.com",
    role: "Data Analyst",
    department: "Analytics",
    status: "Part Time",
    avatar: "/placeholder.svg?height=32&width=32"
  }
]

export function DashboardContent() {
  return (
    <div className="space-y-6 min-h-screen animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 kpi-grid">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="bg-card text-card-foreground border-border shadow-sm transition-transform will-change-transform hover:translate-y-[-2px]">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{kpi.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <span className={kpi.changeType === 'positive' ? 'text-green-400' : kpi.changeType === 'negative' ? 'text-red-400' : 'text-muted-foreground'}>
                  {kpi.change}
                </span>
                <span className="text-muted-foreground">{kpi.subtitle}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 charts-row">
        {/* Sales Performance Chart */}
        <Card className="bg-card text-card-foreground border-border shadow-sm animate-slide-up">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Sales Performance</CardTitle>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    2 Weeks <ChevronDown className="w-4 h-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-popover border border-border">
                  <DropdownMenuItem>1 Week</DropdownMenuItem>
                  <DropdownMenuItem>2 Weeks</DropdownMenuItem>
                  <DropdownMenuItem>1 Month</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="flex gap-6 text-sm">
              <div>
                <div className="text-xl font-bold">$1,843</div>
                <div className="text-xs text-green-400">↗ 29%</div>
                <div className="text-xs text-muted-foreground">Weekly Revenue</div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={salesData} barCategoryGap={6} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--popover-foreground)' }}
                />
                <Bar dataKey="revenue" fill="url(#blueGradient)" radius={[4, 4, 0, 0]} isAnimationActive animationDuration={900} animationBegin={120} />
                <defs>
                  <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" />
                    <stop offset="100%" stopColor="var(--chart-2)" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Email Data Chart */}
        <Card className="bg-card text-card-foreground border-border shadow-sm animate-slide-up">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Email Metrics</CardTitle>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[var(--chart-1)]"></div>
                  <span className="text-muted-foreground">Click Through Rate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[var(--muted-foreground)]"></div>
                  <span className="text-muted-foreground">Open Rate</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={emailData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="year" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--popover-foreground)' }}
                />
                <Line type="monotone" dataKey="clickThrough" stroke="var(--chart-1)" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 4 }} isAnimationActive animationDuration={1000} animationBegin={150} />
                <Line type="monotone" dataKey="openRate" stroke="var(--muted-foreground)" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 4 }} isAnimationActive animationDuration={1000} animationBegin={220} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Employee Table */}
      <Card className="bg-card text-card-foreground border-border shadow-sm animate-slide-up">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Team Directory</CardTitle>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search team" 
                  className="pl-10 w-64 border-border bg-muted text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                All Status <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                All Role <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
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
                <TableHead className="text-muted-foreground">Employee ID</TableHead>
                <TableHead className="text-muted-foreground">Employee name</TableHead>
                <TableHead className="text-muted-foreground">Email</TableHead>
                <TableHead className="text-muted-foreground">Role</TableHead>
                <TableHead className="text-muted-foreground">Departments</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="table-anim">
              {employees.map((employee) => (
                <TableRow key={employee.id} className="border-border">
                  <TableCell className="text-muted-foreground">{employee.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8 transition-transform hover:scale-[1.03]">
                        <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <span>{employee.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{employee.email}</TableCell>
                  <TableCell className="text-muted-foreground">{employee.role}</TableCell>
                  <TableCell className="text-muted-foreground">{employee.department}</TableCell>
                  <TableCell>
                    <Badge className={
                      employee.status === 'Full Time' ? 'bg-green-600 text-white' :
                      employee.status === 'Freelance' ? 'bg-amber-500 text-black' : 'bg-blue-600 text-white'
                    }>
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground transition-transform hover:scale-[1.05]">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground transition-transform hover:scale-[1.05]">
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
