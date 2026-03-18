import { Header } from "@/components/header"
import { EventCard } from "@/components/event-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "lucide-react"

export default function EventsPage() {
  const upcomingEvents = [
    {
      title: "Hackathon 2024",
      club: "Tech Innovation Club",
      date: "March 15, 2024",
      time: "9:00 AM - 6:00 PM",
      location: "Engineering Building, Hall A",
      attendees: 120,
      status: "upcoming" as const,
    },
    {
      title: "Photography Exhibition",
      club: "Photography Society",
      date: "March 18, 2024",
      time: "2:00 PM - 8:00 PM",
      location: "Arts Center Gallery",
      attendees: 85,
      status: "upcoming" as const,
    },
    {
      title: "Inter-College Debate",
      club: "Debate Club",
      date: "March 20, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Main Auditorium",
      attendees: 200,
      status: "upcoming" as const,
    },
    {
      title: "Basketball Tournament",
      club: "Basketball Team",
      date: "March 22, 2024",
      time: "3:00 PM - 7:00 PM",
      location: "Sports Complex",
      attendees: 150,
      status: "upcoming" as const,
    },
  ]

  const ongoingEvents = [
    {
      title: "Tech Workshop Series",
      club: "Tech Innovation Club",
      date: "March 10-14, 2024",
      time: "4:00 PM - 6:00 PM",
      location: "Computer Lab 3",
      attendees: 45,
      status: "ongoing" as const,
    },
  ]

  const pastEvents = [
    {
      title: "Annual Drama Production",
      club: "Drama Society",
      date: "February 28, 2024",
      time: "7:00 PM - 9:30 PM",
      location: "Main Theater",
      attendees: 300,
      status: "completed" as const,
    },
    {
      title: "Robotics Competition",
      club: "Robotics Club",
      date: "February 25, 2024",
      time: "10:00 AM - 5:00 PM",
      location: "Engineering Lab",
      attendees: 95,
      status: "completed" as const,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Events</h1>
            <p className="mt-2 text-muted-foreground">Stay updated with all campus activities and events</p>
          </div>
          <Button>
            <Calendar className="mr-2 h-4 w-4" />
            Add to Calendar
          </Button>
        </div>

        {/* Events Tabs */}
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="mb-8 grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
            <TabsTrigger value="past">Past</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {upcomingEvents.map((event, index) => (
                <EventCard key={index} {...event} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ongoing" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {ongoingEvents.map((event, index) => (
                <EventCard key={index} {...event} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {pastEvents.map((event, index) => (
                <EventCard key={index} {...event} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
