import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock } from "lucide-react"

interface EventCardProps {
  title: string
  club: string
  date: string
  time: string
  location: string
  attendees: number
  status: "upcoming" | "ongoing" | "completed"
}

export function EventCard({ title, club, date, time, location, attendees, status }: EventCardProps) {
  const statusColors = {
    upcoming: "bg-primary/10 text-primary border-primary/20",
    ongoing: "bg-accent/10 text-accent border-accent/20",
    completed: "bg-muted text-muted-foreground border-border",
  }

  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="text-balance text-lg font-semibold leading-tight text-foreground">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{club}</p>
          </div>
          <Badge variant="outline" className={statusColors[status]}>
            {status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{date}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{time}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{location}</span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-sm text-muted-foreground">{attendees} attending</span>
          <Button size="sm" variant={status === "upcoming" ? "default" : "outline"}>
            {status === "upcoming" ? "Register" : "View Details"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
