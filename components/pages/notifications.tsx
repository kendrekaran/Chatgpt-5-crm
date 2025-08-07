"use client"

import { Bell, Mail, MessageSquare, Calendar, Users, CheckCircle, AlertTriangle, Info } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const notifications = [
  {
    id: 1,
    type: "message",
    icon: MessageSquare,
    title: "New message from Sarah Johnson",
    description: "Hey, can we schedule a meeting to discuss the project timeline?",
    time: "2 minutes ago",
    read: false,
    priority: "normal"
  },
  {
    id: 2,
    type: "calendar",
    icon: Calendar,
    title: "Meeting reminder",
    description: "Team standup meeting starts in 15 minutes",
    time: "13 minutes ago",
    read: false,
    priority: "high"
  },
  {
    id: 3,
    type: "system",
    icon: CheckCircle,
    title: "Project milestone completed",
    description: "CRM Dashboard Redesign - Phase 1 has been completed successfully",
    time: "1 hour ago",
    read: true,
    priority: "normal"
  },
  {
    id: 4,
    type: "user",
    icon: Users,
    title: "New team member added",
    description: "Alex Chen has been added to the Development team",
    time: "2 hours ago",
    read: true,
    priority: "low"
  },
  {
    id: 5,
    type: "alert",
    icon: AlertTriangle,
    title: "System maintenance scheduled",
    description: "Scheduled maintenance will occur tonight from 2:00 AM to 4:00 AM",
    time: "3 hours ago",
    read: false,
    priority: "high"
  },
  {
    id: 6,
    type: "email",
    icon: Mail,
    title: "Weekly report generated",
    description: "Your weekly performance report is ready for review",
    time: "1 day ago",
    read: true,
    priority: "normal"
  }
]

export function NotificationsContent() {
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="space-y-6 min-h-screen">
      {/* Notification Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold">{unreadCount}</div>
                <div className="text-sm text-muted-foreground">Unread</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-600 text-white">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold">{notifications.filter(n => n.read).length}</div>
                <div className="text-sm text-muted-foreground">Read</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-500 text-white">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold">{notifications.filter(n => n.priority === 'high').length}</div>
                <div className="text-sm text-muted-foreground">High Priority</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500 text-black">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold">{notifications.length}</div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications List */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Notifications</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                Mark All Read
              </Button>
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                Settings
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`p-4 rounded-lg border transition-colors ${notification.read ? 'border-border bg-muted' : 'border-border bg-card'}`}
            >
              <div className="flex items-start gap-4">
                <div 
                  className={`p-2 rounded-lg flex-shrink-0 ${
                    notification.type === 'message' ? 'bg-blue-600 text-white' :
                    notification.type === 'calendar' ? 'bg-amber-500 text-black' :
                    notification.type === 'system' ? 'bg-green-600 text-white' :
                    notification.type === 'user' ? 'bg-neutral-600 text-white' :
                    'bg-red-500 text-white'
                  }`}
                >
                  <notification.icon className="w-4 h-4" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium mb-1">{notification.title}</h4>
                      <p className="text-sm text-muted-foreground">{notification.description}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {notification.priority === 'high' && (
                        <Badge className="bg-red-500 text-white">High</Badge>
                      )}
                      {!notification.read && (
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                    <div className="flex items-center gap-2">
                      {!notification.read && (
                        <Button variant="ghost" size="sm" className="text-xs text-primary hover:text-primary/80">
                          Mark as read
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground">
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
