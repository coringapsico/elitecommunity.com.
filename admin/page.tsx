"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminDashboard } from "@/components/elite/admin-dashboard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, Lock, Mail } from "lucide-react"

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const adminSession = localStorage.getItem("elite_admin_session")
    if (adminSession) {
      const session = JSON.parse(adminSession)
      if (session.role === "CEO" && Date.now() - session.timestamp < 24 * 60 * 60 * 1000) {
        setIsAuthenticated(true)
      }
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const currentUser = localStorage.getItem("elite_user")
    if (currentUser) {
      const user = JSON.parse(currentUser)
      if (user.role === "CEO") {
        const session = {
          role: "CEO",
          timestamp: Date.now(),
          userId: user.id,
        }
        localStorage.setItem("elite_admin_session", JSON.stringify(session))
        setIsAuthenticated(true)
        setLoading(false)
        return
      }
    }

    // CEO credentials fallback
    if (email === "ceo@elitecommunity.com" && password === "EliteCEO2026") {
      const session = {
        role: "CEO",
        timestamp: Date.now(),
      }
      localStorage.setItem("elite_admin_session", JSON.stringify(session))
      setIsAuthenticated(true)
    } else {
      alert("Credenciais inválidas. Apenas o CEO tem acesso.")
    }
    setLoading(false)
  }

  const handleLogout = () => {
    localStorage.removeItem("elite_admin_session")
    setIsAuthenticated(false)
    router.push("/")
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

        <Card className="w-full max-w-md relative z-10 border-primary/20 bg-card/95 backdrop-blur">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <Shield className="h-16 w-16 text-primary animate-glow" />
            </div>
            <CardTitle className="text-3xl font-bold text-primary">Admin Panel</CardTitle>
            <CardDescription>Acesso restrito apenas para o CEO</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email do CEO</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="ceo@elitecommunity.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9"
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Autenticando..." : "Acessar Dashboard"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <AdminDashboard onLogout={handleLogout} />
}
