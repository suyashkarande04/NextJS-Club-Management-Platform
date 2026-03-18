"use client"

import { Header } from "@/components/header"
import { ClubCard } from "@/components/club-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter } from "lucide-react"
import { useState } from "react"

export default function ClubsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = ["All", "Technology", "Arts", "Sports", "Academic", "Social", "Cultural"]

  const clubs = [
    {
      id: "1",
      name: "Tech Innovation Club",
      category: "Technology",
      description: "Explore cutting-edge technologies, build projects, and connect with fellow tech enthusiasts.",
      members: 245,
      image: "/technology-coding-students.jpg",
      upcomingEvents: 3,
    },
    {
      id: "2",
      name: "Photography Society",
      category: "Arts",
      description: "Capture moments, learn techniques, and showcase your creative vision through photography.",
      members: 189,
      image: "/creative-photography-camera.png",
      upcomingEvents: 2,
    },
    {
      id: "3",
      name: "Debate Club",
      category: "Academic",
      description: "Sharpen your critical thinking and public speaking skills through competitive debates.",
      members: 156,
      image: "/debate-discussion-students.jpg",
      upcomingEvents: 4,
    },
    {
      id: "4",
      name: "Basketball Team",
      category: "Sports",
      description: "Join our competitive basketball team and represent the college in tournaments.",
      members: 78,
      image: "/basketball-sports-team.jpg",
      upcomingEvents: 5,
    },
    {
      id: "5",
      name: "Drama Society",
      category: "Arts",
      description: "Express yourself through theater, acting workshops, and annual productions.",
      members: 134,
      image: "/theater-drama-performance.jpg",
      upcomingEvents: 2,
    },
    {
      id: "6",
      name: "Robotics Club",
      category: "Technology",
      description: "Design, build, and program robots for competitions and innovative projects.",
      members: 167,
      image: "/robotics-engineering-technology.jpg",
      upcomingEvents: 3,
    },
  ]

  const filteredClubs = selectedCategory === "All" ? clubs : clubs.filter((club) => club.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Explore Clubs</h1>
          <p className="mt-2 text-muted-foreground">Find your community and join clubs that match your interests</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search clubs..." className="pl-10" />
          </div>

          <Button variant="outline" className="md:w-auto bg-transparent">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer px-4 py-2 text-sm transition-colors"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Clubs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredClubs.map((club) => (
            <ClubCard key={club.id} {...club} />
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-muted-foreground">No clubs found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}
