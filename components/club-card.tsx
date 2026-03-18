import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar } from "lucide-react"
import Link from "next/link"

interface ClubCardProps {
  id: string
  name: string
  category: string
  description: string
  members: number
  image: string
  upcomingEvents: number
}

export function ClubCard({ id, name, category, description, members, image, upcomingEvents }: ClubCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute right-3 top-3">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur">
            {category}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3">
        <h3 className="text-balance text-xl font-semibold leading-tight text-foreground">{name}</h3>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground line-clamp-2">{description}</p>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            <span>{members} members</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>{upcomingEvents} events</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="gap-2 pt-0">
        <Button asChild className="flex-1">
          <Link href={`/clubs/${id}`}>View Details</Link>
        </Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          Join Club
        </Button>
      </CardFooter>
    </Card>
  )
}
