import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Users, Calendar, Trophy, Sparkles } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const featuredClubs = [
    {
      name: "Tech Innovation Club",
      category: "Technology",
      members: 245,
      image: "/technology-coding-students.jpg",
    },
    {
      name: "Photography Society",
      category: "Arts",
      members: 189,
      image: "/creative-photography-camera.png",
    },
    {
      name: "Debate Club",
      category: "Academic",
      members: 156,
      image: "/debate-discussion-students.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="container px-4 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="mr-1 h-3 w-3" />
              Welcome to Campus Life
            </Badge>
            <h1 className="text-balance text-4xl font-bold leading-tight text-foreground md:text-6xl">
              Discover Your Community on Campus
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              Join clubs, attend events, and connect with students who share your passions. Your college experience
              starts here.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/clubs">
                  Explore Clubs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/events">View Events</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-card">
        <div className="container px-4 py-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">150+</p>
              <p className="text-sm text-muted-foreground">Active Clubs</p>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                <Calendar className="h-7 w-7 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">500+</p>
              <p className="text-sm text-muted-foreground">Events Yearly</p>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">5,000+</p>
              <p className="text-sm text-muted-foreground">Active Members</p>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                <Trophy className="h-7 w-7 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">100+</p>
              <p className="text-sm text-muted-foreground">Achievements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Clubs */}
      <section className="container px-4 py-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Featured Clubs</h2>
            <p className="mt-2 text-muted-foreground">Popular clubs on campus</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/clubs">View All</Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredClubs.map((club, index) => (
            <Card key={index} className="group overflow-hidden transition-all hover:shadow-lg">
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                <img
                  src={club.image || "/placeholder.svg"}
                  alt={club.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute right-3 top-3">
                  <Badge variant="secondary" className="bg-background/90 backdrop-blur">
                    {club.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-balance text-xl font-semibold text-foreground">{club.name}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{club.members} members</span>
                  <Button size="sm">Join Now</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-primary/5">
        <div className="container px-4 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">Ready to Get Involved?</h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Create your profile, join clubs, and start making connections today.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/dashboard">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/clubs">Browse Clubs</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
