"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Menu, X, Crown, Star, Sparkles, UserCheck } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"

interface HeaderProps {
  user: {
    username: string
    avatar: string
    role: string
    code: string
  }
}

const roleColors = {
  CEO: "bg-gradient-to-r from-yellow-500 to-orange-500",
  "Suporte Elite": "bg-gradient-to-r from-blue-500 to-cyan-500",
  "VIP Black": "bg-gradient-to-r from-purple-500 to-pink-500",
  "VIP Premium": "bg-gradient-to-r from-red-500 to-rose-500",
  ".gg/elitecommunity": "bg-gradient-to-r from-gray-500 to-gray-600",
}

const roleIcons = {
  CEO: Crown,
  "Suporte Elite": Shield,
  "VIP Black": Sparkles,
  "VIP Premium": Star,
  ".gg/elitecommunity": UserCheck,
}

export function Header({ user }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("elite_user")
    router.push("/auth/login")
  }

  const RoleIcon = roleIcons[user.role as keyof typeof roleIcons] || UserCheck

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary animate-glow" />
            <div>
              <h1 className="text-xl font-bold">Elite Community</h1>
              <p className="text-xs text-muted-foreground">FiveM Scripts</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="#scripts" className="text-sm font-medium hover:text-primary transition-colors">
              Scripts
            </Link>
            <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              Sobre
            </Link>
            {user.role === "CEO" && (
              <Link href="/admin" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                Admin
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Badge className={`${roleColors[user.role as keyof typeof roleColors]} text-white`}>
                <RoleIcon className="h-3 w-3 mr-1" />
                {user.code}
              </Badge>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
                    <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.username}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.code}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Badge
                    className={`${roleColors[user.role as keyof typeof roleColors]} text-white w-full justify-center`}
                  >
                    <RoleIcon className="h-3 w-3 mr-1" />
                    {user.role}
                  </Badge>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              className="md:hidden"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 animate-slide-up">
            <Link
              href="/"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="#scripts"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Scripts
            </Link>
            <Link
              href="#about"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre
            </Link>
            {user.role === "CEO" && (
              <Link
                href="/admin"
                className="block py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Admin Panel
              </Link>
            )}
            <div className="pt-2">
              <Badge className={`${roleColors[user.role as keyof typeof roleColors]} text-white`}>
                <RoleIcon className="h-3 w-3 mr-1" />
                {user.code}
              </Badge>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
