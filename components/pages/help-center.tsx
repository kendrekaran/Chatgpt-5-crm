"use client"

import { Search, Book, MessageCircle, Phone, Mail, ExternalLink, ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const helpCategories = [
  {
    title: "Getting Started",
    description: "Learn the basics of using the CRM system",
    articles: 12,
    icon: Book
  },
  {
    title: "Account Management",
    description: "Manage your profile, settings, and preferences",
    articles: 8,
    icon: MessageCircle
  },
  {
    title: "Projects & Tasks",
    description: "Create, manage, and track your projects",
    articles: 15,
    icon: Book
  },
  {
    title: "Reports & Analytics",
    description: "Generate reports and analyze your data",
    articles: 10,
    icon: Book
  }
]

const popularArticles = [
  "How to create a new project",
  "Setting up team permissions",
  "Generating monthly reports",
  "Customizing your dashboard",
  "Managing employee leave requests",
  "Integrating with third-party tools"
]

const contactOptions = [
  {
    title: "Live Chat",
    description: "Chat with our support team",
    icon: MessageCircle,
    action: "Start Chat",
    available: true
  },
  {
    title: "Email Support",
    description: "Send us an email",
    icon: Mail,
    action: "Send Email",
    available: true
  },
  {
    title: "Phone Support",
    description: "Call our support line",
    icon: Phone,
    action: "Call Now",
    available: false
  }
]

export function HelpCenterContent() {
  return (
    <div className="space-y-6 min-h-screen">
      {/* Search Section */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">How can we help you?</h2>
          <p className="mb-6 text-muted-foreground">
            Search our knowledge base or browse categories below
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search for help articles..." 
              className="pl-10 border-border bg-muted text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Help Categories */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-4">Browse by Category</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {helpCategories.map((category, index) => (
                <Card key={index} className="bg-card text-card-foreground border-border shadow-sm cursor-pointer hover:border-accent transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                        <category.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{category.title}</h4>
                        <p className="text-sm mb-2 text-muted-foreground">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{category.articles} articles</span>
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Popular Articles */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Popular Articles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {popularArticles.map((article, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-accent transition-colors cursor-pointer bg-card">
                  <span>{article}</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Contact Support */}
        <div className="space-y-6">
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Contact Support</CardTitle>
              <p className="text-sm text-muted-foreground">
                Can't find what you're looking for? Get in touch with our support team.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {contactOptions.map((option, index) => (
                <div key={index} className="p-4 rounded-lg border border-border bg-card">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                      <option.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-medium">{option.title}</h4>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                  </div>
                  <Button 
                    className="w-full" 
                    disabled={!option.available}
                    variant={option.available ? 'default' : 'secondary'}
                  >
                    {option.action}
                  </Button>
                  {!option.available && (
                    <p className="text-xs mt-2 text-center text-muted-foreground">
                      Available Mon-Fri 9AM-5PM
                    </p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                "System Status",
                "Feature Requests",
                "API Documentation",
                "Video Tutorials",
                "Community Forum"
              ].map((link, index) => (
                <Button key={index} variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {link}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
