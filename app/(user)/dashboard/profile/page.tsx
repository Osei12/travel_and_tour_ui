"use client"

import { useState } from "react"
import { User, Mail, Phone, Calendar, MapPin, Edit2, Camera } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { userProfile } from "@/lib/mock-data"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your account information</p>
        </div>
        <Button variant={isEditing ? "secondary" : "default"} onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "Cancel" : "Edit Profile"}
          {!isEditing && <Edit2 className="ml-2 h-4 w-4" />}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="border-2 lg:col-span-1">
          <CardContent className="flex flex-col items-center pt-6 text-center">
            <div className="relative">
              <Avatar className="h-32 w-32 ring-4 ring-primary/10">
                <AvatarImage src={userProfile.avatar || "/placeholder.svg"} alt={userProfile.name} />
                <AvatarFallback className="text-2xl">JD</AvatarFallback>
              </Avatar>
              {isEditing && (
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute bottom-0 right-0 h-10 w-10 rounded-full shadow-lg"
                >
                  <Camera className="h-5 w-5" />
                </Button>
              )}
            </div>

            <h3 className="mt-4 text-xl font-semibold">{userProfile.name}</h3>
            <p className="text-sm text-muted-foreground">{userProfile.email}</p>

            <Badge variant="secondary" className="mt-4">
              {userProfile.membershipLevel} Member
            </Badge>

            <div className="mt-6 w-full space-y-3 border-t pt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Member Since</span>
                <span className="font-medium">
                  {new Date(userProfile.joinDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total Bookings</span>
                <span className="font-medium">{userProfile.totalBookings}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <Card className="border-2 lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your personal details and contact information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <Input id="firstName" defaultValue="John" disabled={!isEditing} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <Input id="lastName" defaultValue="Doe" disabled={!isEditing} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" defaultValue={userProfile.email} disabled={!isEditing} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <Input id="phone" defaultValue={userProfile.phone} disabled={!isEditing} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <Input id="dob" type="date" defaultValue="1990-01-15" disabled={!isEditing} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="nationality">Nationality</Label>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <Input id="nationality" defaultValue="United States" disabled={!isEditing} />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell us about yourself..."
                defaultValue="Travel enthusiast who loves exploring new cultures and landscapes."
                disabled={!isEditing}
                rows={4}
              />
            </div>

            {isEditing && (
              <div className="flex gap-2 pt-4">
                <Button>Save Changes</Button>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Additional Sections */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Travel Preferences</CardTitle>
            <CardDescription>Customize your travel experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Preferred Tour Categories</Label>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Adventure</Badge>
                <Badge variant="secondary">Cultural</Badge>
                <Badge variant="outline">Wildlife</Badge>
                <Badge variant="outline">Historical</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Budget Range</Label>
              <p className="text-sm text-muted-foreground">$500 - $3000 per trip</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Emergency Contact</CardTitle>
            <CardDescription>Contact information in case of emergency</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Contact Name</Label>
              <Input defaultValue="Jane Doe" disabled={!isEditing} />
            </div>

            <div className="space-y-2">
              <Label>Contact Phone</Label>
              <Input defaultValue="+1 555 987 6543" disabled={!isEditing} />
            </div>

            <div className="space-y-2">
              <Label>Relationship</Label>
              <Input defaultValue="Spouse" disabled={!isEditing} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
