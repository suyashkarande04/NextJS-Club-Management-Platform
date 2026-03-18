import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Calendar, MapPin, Mail, Globe, Instagram, Twitter } from "lucide-react"

export default function ClubDetailPage() {
  const clubMembers = [
    { name: "Alex Johnson", role: "President", avatar: "/diverse-person-avatars.png" },
    { name: "Sarah Williams", role: "Vice President", avatar: "/diverse-person-avatars.png" },
    { name: "Michael Chen", role: "Secretary", avatar: "/diverse-person-avatars.png" },
    { name: "Emily Davis", role: "Treasurer", avatar: "/diverse-person-avatars.png" },
  ]

  const upcomingEvents = [
    {
      title: "Hackathon 2024",
      date: "March 15, 2024",
      time: "9:00 AM - 6:00 PM",
      location: "Engineering Building, Hall A",
    },
    {
      title: "Tech Talk: AI & Machine Learning",
      date: "March 22, 2024",
      time: "4:00 PM - 6:00 PM",
      location: "Computer Lab 3",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <div className="relative h-64 w-full overflow-hidden bg-muted">
        <img src="/technology-coding-students.jpg" alt="Club cover" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="container px-4">
        {/* Club Header */}
        <div className="relative -mt-16 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-3">
                    <h1 className="text-3xl font-bold text-foreground">Tech Innovation Club</h1>
                    <Badge>Technology</Badge>
                  </div>
                  <p className="text-pretty leading-relaxed text-muted-foreground">
                    A community of tech enthusiasts exploring cutting-edge technologies, building innovative projects,
                    and fostering collaboration among students passionate about technology and innovation.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>245 members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>Founded 2018</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>Engineering Building</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button size="lg" className="w-full md:w-auto">
                    Join Club
                  </Button>
                  <Button size="lg" variant="outline" className="w-full md:w-auto bg-transparent">
                    Contact Us
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="about" className="mb-8">
          <TabsList className="mb-6">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>About Us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="mb-2 font-semibold text-foreground">Our Mission</h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">
                    To create a vibrant community where students can explore, learn, and innovate with technology. We
                    aim to bridge the gap between academic learning and real-world applications through hands-on
                    projects, workshops, and collaborative initiatives.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">What We Do</h3>
                  <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>Weekly coding workshops and tech talks</li>
                    <li>Hackathons and coding competitions</li>
                    <li>Collaborative project development</li>
                    <li>Industry networking events</li>
                    <li>Mentorship programs for beginners</li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-foreground">Connect With Us</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" size="sm">
                      <Mail className="mr-2 h-4 w-4" />
                      Email
                    </Button>
                    <Button variant="outline" size="sm">
                      <Globe className="mr-2 h-4 w-4" />
                      Website
                    </Button>
                    <Button variant="outline" size="sm">
                      <Instagram className="mr-2 h-4 w-4" />
                      Instagram
                    </Button>
                    <Button variant="outline" size="sm">
                      <Twitter className="mr-2 h-4 w-4" />
                      Twitter
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="rounded-lg border border-border p-4">
                    <h3 className="font-semibold text-foreground">{event.title}</h3>
                    <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <Button size="sm" className="mt-3">
                      Register Now
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="members" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Leadership Team</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {clubMembers.map((member, index) => (
                    <div key={index} className="text-center">
                      <div className="mx-auto mb-3 h-24 w-24 overflow-hidden rounded-full bg-muted">
                        <img
                          src={member.avatar || "/placeholder.svg"}
                          alt={member.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="font-medium text-foreground">{member.name}</p>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gallery" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-video overflow-hidden rounded-lg bg-muted">
                  <img
                    src={`/technology-event-.jpg?height=300&width=400&query=technology+event+${i}`}
                    alt={`Gallery image ${i}`}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
