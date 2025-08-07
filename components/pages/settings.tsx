"use client"

import { Bell, Lock, User, Globe, Palette, Shield, Database, Mail } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

export function SettingsContent() {
  return (
    <div className="space-y-6 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { icon: User, label: "Profile", active: true },
                { icon: Bell, label: "Notifications" },
                { icon: Lock, label: "Security" },
                { icon: Globe, label: "Language & Region" },
                { icon: Palette, label: "Appearance" },
                { icon: Shield, label: "Privacy" },
                { icon: Database, label: "Data & Storage" },
                { icon: Mail, label: "Email Preferences" }
              ].map((item, index) => (
                <Button
                  key={index}
                  variant={item.active ? "secondary" : "ghost"}
                  className={`w-full justify-start gap-3 ${item.active ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <p className="text-sm text-muted-foreground">
                Update your account profile information and email address.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="w-20 h-20">
                  <AvatarImage src="/placeholder.svg?height=80&width=80" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <div>
                  <Button className="mb-2">
                    Change Avatar
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    JPG, GIF or PNG. 1MB max.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input 
                    id="firstName" 
                    defaultValue="John" 
                    className="border-border bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input 
                    id="lastName" 
                    defaultValue="Smith" 
                    className="border-border bg-muted"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  defaultValue="john.smith@company.com" 
                  className="border-border bg-muted"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  defaultValue="+1 (555) 123-4567" 
                  className="border-border bg-muted"
                  placeholder="Phone number"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <textarea 
                  id="bio" 
                  rows={3}
                  defaultValue="Senior UI/UX Designer with 5+ years of experience in creating user-centered designs."
                  className="w-full px-3 py-2 border border-border rounded-md bg-muted resize-none"
                  placeholder="Tell us about yourself"
                />
              </div>
              
              <div className="flex justify-end gap-3">
                <Button variant="outline" className="border-border text-muted-foreground">
                  Cancel
                </Button>
                <Button>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <p className="text-sm text-muted-foreground">
                Choose how you want to be notified about updates and activities.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                {
                  title: "Email Notifications",
                  description: "Receive email updates about your account activity",
                  enabled: true
                },
                {
                  title: "Push Notifications",
                  description: "Get push notifications on your devices",
                  enabled: true
                },
                {
                  title: "SMS Notifications",
                  description: "Receive text messages for important updates",
                  enabled: false
                },
                {
                  title: "Marketing Emails",
                  description: "Get emails about new features and promotions",
                  enabled: false
                }
              ].map((setting, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="font-medium">{setting.title}</div>
                      <div className="text-sm text-muted-foreground">{setting.description}</div>
                    </div>
                    <Switch defaultChecked={setting.enabled} />
                  </div>
                  {index < 3 && <Separator className="mt-4" />}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <p className="text-sm text-muted-foreground">
                Manage your account security and authentication settings.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input 
                  id="currentPassword" 
                  type="password" 
                  className="border-border bg-muted"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input 
                  id="newPassword" 
                  type="password" 
                  className="border-border bg-muted"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input 
                  id="confirmPassword" 
                  type="password" 
                  className="border-border bg-muted"
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="font-medium">Two-Factor Authentication</div>
                  <div className="text-sm text-muted-foreground">Add an extra layer of security to your account</div>
                </div>
                <Button variant="outline" className="border-border text-muted-foreground">
                  Enable 2FA
                </Button>
              </div>
              
              <div className="flex justify-end">
                <Button>
                  Update Password
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
