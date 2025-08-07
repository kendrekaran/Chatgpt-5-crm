"use client"

import { useState } from "react"
import { BarChart3, Calendar, ChevronDown, CreditCard, HelpCircle, Home, Mail, Bell, Search, Settings, Users, UserPlus, FolderOpen, ClipboardList } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarInput, 
  SidebarInset, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider, 
  SidebarRail, 
  SidebarTrigger 
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

const sidebarItems = [
  { icon: Home, label: "Dashboard", href: "/", active: true },
  { icon: FolderOpen, label: "Projects", href: "/projects" },
  { icon: Calendar, label: "Calendar", href: "/calendar" },
  { icon: ClipboardList, label: "Leave Management", href: "/leave" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
  { icon: HelpCircle, label: "Help Center", href: "/help" },
  { icon: BarChart3, label: "Performance", href: "/performance" },
  { icon: CreditCard, label: "Payrolls", href: "/payrolls" },
  { icon: Mail, label: "Invoices", href: "/invoices" },
  { icon: Users, label: "Employees", href: "/employees" },
  { icon: UserPlus, label: "Recruitment", href: "/recruitment" },
]

interface CRMLayoutProps {
  children: React.ReactNode
}

export function CRMLayout({ children }: CRMLayoutProps) {
  const [currentPage, setCurrentPage] = useState("Dashboard")

  return (
    <div className="min-h-screen bg-background text-foreground" >
      <SidebarProvider className="bg-background">
        <Sidebar  className="border-r border-border">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <div className="flex items-center gap-3 px-2 py-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary">
                    <span className="text-primary-foreground font-bold text-sm">N</span>
                  </div>
                  <span className="text-xl font-semibold">NovaCRM</span>
                </div>
              </SidebarMenuItem>
            </SidebarMenu>
            
            <SidebarGroup className="py-0">
              <SidebarGroupContent className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <SidebarInput 
                  placeholder="Search" 
                  className="pl-10 border-border text-foreground placeholder:text-muted-foreground bg-background"
                />
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
                Main Menu
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sidebarItems.map((item, index) => (
                    <SidebarMenuItem key={index}>
                      <SidebarMenuButton 
                        onClick={() => setCurrentPage(item.label)}
                        isActive={currentPage === item.label}
                        className="gap-3"
                      >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarRail />
        </Sidebar>

        <SidebarInset>
          {/* Top Navigation */}
          <header className="border-b border-border p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4" />
                <h1 className="text-2xl font-semibold">{currentPage}</h1>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    <Mail className="w-4 h-4 mr-2" />
                    Overview
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    Order
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    Sales
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search..." 
                    className="pl-10 w-80 border-border text-foreground placeholder:text-muted-foreground bg-muted"
                  />
                </div>
                <Button variant="ghost" size="icon">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                </Button>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-destructive"></span>
                </Button>
                <Avatar>
                  <AvatarImage src="/placeholder.svg?height=32&width=32" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <Button>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Invite
                </Button>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="p-6">
            {currentPage === "Dashboard" && <DashboardContent />}
            {currentPage === "Projects" && <ProjectsContent />}
            {currentPage === "Calendar" && <CalendarContent />}
            {currentPage === "Leave Management" && <LeaveManagementContent />}
            {currentPage === "Settings" && <SettingsContent />}
            {currentPage === "Notifications" && <NotificationsContent />}
            {currentPage === "Help Center" && <HelpCenterContent />}
            {currentPage === "Performance" && <PerformanceContent />}
            {currentPage === "Payrolls" && <PayrollsContent />}
            {currentPage === "Invoices" && <InvoicesContent />}
            {currentPage === "Employees" && <EmployeesContent />}
            {currentPage === "Recruitment" && <RecruitmentContent />}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

// Import components for different pages
import { DashboardContent } from "@/components/pages/dashboard"
import { ProjectsContent } from "@/components/pages/projects"
import { CalendarContent } from "@/components/pages/calendar"
import { LeaveManagementContent } from "@/components/pages/leave-management"
import { SettingsContent } from "@/components/pages/settings"
import { NotificationsContent } from "@/components/pages/notifications"
import { HelpCenterContent } from "@/components/pages/help-center"
import { PerformanceContent } from "@/components/pages/performance"
import { PayrollsContent } from "@/components/pages/payrolls"
import { InvoicesContent } from "@/components/pages/invoices"
import { EmployeesContent } from "@/components/pages/employees"
import { RecruitmentContent } from "@/components/pages/recruitment"
