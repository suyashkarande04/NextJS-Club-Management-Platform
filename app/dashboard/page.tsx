import { Header } from "@/components/header"
import { StatsCard } from "@/components/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, Trophy, TrendingUp, Clock, MapPin } from "lucide-react"

export default function DashboardPage() {
  const myClubs = [
    { name: "Tech Innovation Club", role: "Member", status: "Active" },
    { name: "Photography Society", role: "Admin", status: "Active" },
    { name: "Debate Club", role: "Member", status: "Active" },
  ]

  const upcomingEvents = [
    {
      title: "Hackathon 2024",
      date: "March 15",
      time: "9:00 AM",
      location: "Engineering Building",
    },
    {
      title: "Photography Workshop",
      date: "March 18",
      time: "2:00 PM",
      location: "Arts Center",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
          <p className="mt-2 text-muted-foreground">Welcome back! Here's your activity overview</p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard title="Clubs Joined" value={3} icon={Users} trend="+1 this month" trendUp={true} />
          <StatsCard title="Events Attended" value={12} icon={Calendar} trend="+3 this month" trendUp={true} />
          <StatsCard title="Achievements" value={8} icon={Trophy} />
          <StatsCard
            title="Participation Rate"
            value="85%"
            icon={TrendingUp}
            trend="+5% from last month"
            trendUp={true}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* My Clubs */}
          <Card>
            <CardHeader>
              <CardTitle>My Clubs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {myClubs.map((club, index) => (
                <div key={index} className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div>
                    <p className="font-medium text-foreground">{club.name}</p>
                    <p className="text-sm text-muted-foreground">{club.role}</p>
                  </div>
                  <Badge variant="outline" className="bg-accent/10 text-accent">
                    {club.status}
                  </Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full bg-transparent">
                Browse More Clubs
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="rounded-lg border border-border p-4">
                  <p className="font-medium text-foreground">{event.title}</p>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Button size="sm" className="mt-3 w-full">
                    View Details
                  </Button>
                </div>
              ))}
              <Button variant="outline" className="w-full bg-transparent">
                View All Events
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Joined Tech Innovation Club</p>
                <p className="text-xs text-muted-foreground">2 days ago</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <Calendar className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Registered for Hackathon 2024</p>
                <p className="text-xs text-muted-foreground">5 days ago</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Trophy className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Earned "Active Participant" badge</p>
                <p className="text-xs text-muted-foreground">1 week ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
