"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Plus, Clock, MapPin } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const events = [
  {
    id: 1,
    title: "Team Standup",
    time: "09:00 AM",
    duration: "30 min",
    type: "meeting",
    attendees: 5,
    location: "Conference Room A"
  },
  {
    id: 2,
    title: "Project Review",
    time: "02:00 PM",
    duration: "1 hour",
    type: "review",
    attendees: 8,
    location: "Virtual"
  },
  {
    id: 3,
    title: "Client Presentation",
    time: "04:00 PM",
    duration: "45 min",
    type: "presentation",
    attendees: 12,
    location: "Main Hall"
  }
]

const upcomingEvents = [
  {
    id: 1,
    title: "Design Workshop",
    date: "Tomorrow",
    time: "10:00 AM",
    type: "workshop",
    attendees: [
      { name: "John Smith", avatar: "/placeholder.svg?height=24&width=24" },
      { name: "Sarah Johnson", avatar: "/placeholder.svg?height=24&width=24" },
      { name: "Mike Wilson", avatar: "/placeholder.svg?height=24&width=24" }
    ]
  },
  {
    id: 2,
    title: "Sprint Planning",
    date: "Feb 15",
    time: "02:00 PM",
    type: "planning",
    attendees: [
      { name: "Emily Davis", avatar: "/placeholder.svg?height=24&width=24" },
      { name: "Alex Chen", avatar: "/placeholder.svg?height=24&width=24" }
    ]
  },
  {
    id: 3,
    title: "All Hands Meeting",
    date: "Feb 20",
    time: "11:00 AM",
    type: "meeting",
    attendees: [
      { name: "David Brown", avatar: "/placeholder.svg?height=24&width=24" },
      { name: "Lisa Wang", avatar: "/placeholder.svg?height=24&width=24" },
      { name: "Tom Anderson", avatar: "/placeholder.svg?height=24&width=24" }
    ]
  }
]

export function CalendarContent() {
  const [currentDate, setCurrentDate] = useState(new Date())
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDayOfMonth }, (_, i) => null)

  return (
    <div className="space-y-6 min-h-screen">
      {/* Calendar Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-semibold">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Event
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-2">
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardContent className="p-6">
              {/* Days of Week Header */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-sm font-medium py-2 text-muted-foreground">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-2">
                {emptyDays.map((_, index) => (
                  <div key={`empty-${index}`} className="h-12"></div>
                ))}
                {days.map((day) => (
                  <div 
                    key={day} 
                    className={`h-12 flex items-center justify-center rounded-lg cursor-pointer transition-colors ${
                      day === new Date().getDate() &&
                      currentDate.getMonth() === new Date().getMonth() &&
                      currentDate.getFullYear() === new Date().getFullYear()
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Events & Upcoming */}
        <div className="space-y-6">
          {/* Today's Events */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Today's Events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {events.map((event) => (
                <div key={event.id} className="p-3 rounded-lg border border-border bg-muted">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">{event.title}</h4>
                    <Badge 
                      className={`text-xs ${event.type === 'meeting' ? 'bg-blue-600 text-white' : event.type === 'review' ? 'bg-amber-500 text-black' : 'bg-green-600 text-white'}`}
                    >
                      {event.type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {event.time} ({event.duration})
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {event.location}
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">
                    {event.attendees} attendees
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="p-3 rounded-lg border border-border bg-muted">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">{event.title}</h4>
                    <Badge 
                      variant="outline"
                      className="border-border text-xs text-muted-foreground"
                    >
                      {event.type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm mb-2 text-muted-foreground">
                    <span>{event.date}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                  </div>
                  <div className="flex -space-x-1">
                    {event.attendees.map((attendee, index) => (
                      <Avatar key={index} className="w-6 h-6 border border-border">
                        <AvatarImage src={attendee.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="text-xs">{attendee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
