"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Link from "next/link"

const formSchema = z.object({
  email: z.string().email({
    message: "Invalid Agent ID format.",
  }),
  password: z.string().min(8, {
    message: "Passcode must be at least 8 characters.",
  }),
})

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null)
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong')
      }

      localStorage.setItem('token', data.token)
      router.push('/dashboard')
    } catch (error: any) {
      setError(error.message)
    }
  }

  return (
    <main className="cyber-login-page grid grid-cols-1 md:grid-cols-2 max-w-6xl w-full h-[80vh] min-h-[700px] overflow-hidden rounded-lg shadow-2xl shadow-primary/20">
      <div className="animated-graphic hidden md:flex">
        <div className="overlay-text p-4">
          Dominate the Digital Realm.
        </div>
      </div>
      <div className="form-container">
        <h1>ACCESS GRANTED</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="form-item">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="form-label">Agent ID (Email)</FormLabel>
                    <FormControl>
                      <Input className="form-input" placeholder="Enter your credentials" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="form-item">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="form-label">Secure Passcode</FormLabel>
                    <FormControl>
                      <Input className="form-input" type="password" placeholder="Authorize your access" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="engage-button">
              ENGAGE
            </Button>
          </form>
        </Form>
        <div className="link-group">
          <Link href="/forgot-password">Forgot Passcode?</Link>
          <Link href="/signup" className="font-bold">New Agent? Register</Link>
        </div>
      </div>
    </main>
  )
}