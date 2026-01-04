"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function DiscordButton() {
  const [discordLink, setDiscordLink] = useState("https://discord.gg/7dZgrenSNN")

  useEffect(() => {
    const savedLink = localStorage.getItem("elite_discord_link")
    if (savedLink) {
      setDiscordLink(savedLink)
    }
  }, [])

  return (
    <a
      href={discordLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed left-6 bottom-6 z-50 animate-slide-in-left"
    >
      <Button
        size="lg"
        className="rounded-full h-14 w-14 p-0 shadow-lg hover:shadow-xl transition-all hover:scale-110 bg-[#5865F2] hover:bg-[#4752C4]"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    </a>
  )
}
