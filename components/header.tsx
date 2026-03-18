"use client"

import { Button } from "@/components/ui/button"
import { Menu, Search, Bell, User } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <span className="font-mono text-lg font-bold text-primary-foreground">CC</span>
            </div>
            <span className="hidden font-semibold text-foreground sm:inline-block">Campus Clubs</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/clubs"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Clubs
            </Link>
            <Link
              href="/events"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Events
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Dashboard
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Bell className="h-5 w-5" />
          </Button>
          <Link href="/login">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <User className="h-5 w-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-border bg-card md:hidden">
          <nav className="container flex flex-col gap-4 px-4 py-4">
            <Link href="/clubs" className="text-sm font-medium text-muted-foreground">
              Clubs
            </Link>
            <Link href="/events" className="text-sm font-medium text-muted-foreground">
              Events
            </Link>
            <Link href="/dashboard" className="text-sm font-medium text-muted-foreground">
              Dashboard
            </Link>
            <Link href="/login" className="text-sm font-medium text-muted-foreground">
              Login
            </Link>
            <Link href="/signup" className="text-sm font-medium text-muted-foreground">
              Sign Up
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}