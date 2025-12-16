"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ContentManagement() {
  const [homeContent, setHomeContent] = useState({
    heroTitle: "Discover the Heart of Ghana",
    heroSubtitle: "Embark on unforgettable journeys through Ghana's rich culture and stunning landscapes",
    aboutText:
      "Ghana Tours is your trusted partner for discovering the beauty and culture of Ghana. With over 10 years of experience...",
  })

  const [contactInfo, setContactInfo] = useState({
    email: "info@ghanatours.com",
    phone: "+233 30 123 4567",
    address: "123 Independence Avenue, Accra, Ghana",
    whatsapp: "+233 24 123 4567",
  })

  const handleSaveHome = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Saving home content:", homeContent)
  }

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Saving contact info:", contactInfo)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Content Management</h1>
        <p className="text-muted-foreground">Manage website content and settings</p>
      </div>

      <Tabs defaultValue="home" className="space-y-6">
        <TabsList>
          <TabsTrigger value="home">Home Page</TabsTrigger>
          <TabsTrigger value="about">About Page</TabsTrigger>
          <TabsTrigger value="contact">Contact Info</TabsTrigger>
          <TabsTrigger value="seo">SEO Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="home">
          <form onSubmit={handleSaveHome} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Hero Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="heroTitle">Hero Title</Label>
                  <Input
                    id="heroTitle"
                    value={homeContent.heroTitle}
                    onChange={(e) => setHomeContent({ ...homeContent, heroTitle: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                  <Textarea
                    id="heroSubtitle"
                    value={homeContent.heroSubtitle}
                    onChange={(e) => setHomeContent({ ...homeContent, heroSubtitle: e.target.value })}
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>About Section</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="aboutText">About Text</Label>
                  <Textarea
                    id="aboutText"
                    value={homeContent.aboutText}
                    onChange={(e) => setHomeContent({ ...homeContent, aboutText: e.target.value })}
                    rows={6}
                  />
                </div>
              </CardContent>
            </Card>

            <Button type="submit">Save Changes</Button>
          </form>
        </TabsContent>

        <TabsContent value="about">
          <Card>
            <CardHeader>
              <CardTitle>About Page Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="aboutPageTitle">Page Title</Label>
                <Input id="aboutPageTitle" placeholder="About Ghana Tours" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="aboutPageContent">Page Content</Label>
                <Textarea id="aboutPageContent" rows={10} placeholder="Enter about page content..." />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact">
          <form onSubmit={handleSaveContact} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={contactInfo.email}
                      onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">WhatsApp</Label>
                    <Input
                      id="whatsapp"
                      value={contactInfo.whatsapp}
                      onChange={(e) => setContactInfo({ ...contactInfo, whatsapp: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={contactInfo.address}
                      onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button type="submit">Save Changes</Button>
          </form>
        </TabsContent>

        <TabsContent value="seo">
          <Card>
            <CardHeader>
              <CardTitle>SEO Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input id="metaTitle" placeholder="Ghana Tours - Discover the Heart of Ghana" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="metaDescription">Meta Description</Label>
                <Textarea id="metaDescription" rows={3} placeholder="Explore Ghana with our expert-guided tours..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="metaKeywords">Meta Keywords</Label>
                <Input id="metaKeywords" placeholder="ghana tours, travel ghana, cape coast, kakum" />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
