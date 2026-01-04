"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/elite/header"
import { Hero } from "@/components/elite/hero"
import { ScriptShowcase } from "@/components/elite/script-showcase"
import { Features } from "@/components/elite/features"
import { Footer } from "@/components/elite/footer"
import { DiscordButton } from "@/components/elite/discord-button"

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const storedUser = localStorage.getItem("elite_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    router.push("/auth/login")
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      <Header user={user} />
      <Hero />
      <ScriptShowcase userRole={user.role} />
      <Features />
      <Footer />
      <DiscordButton />
    </main>
  )
}
