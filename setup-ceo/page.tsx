"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Crown, CheckCircle } from "lucide-react"

export default function SetupCEOPage() {
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [alreadyCEO, setAlreadyCEO] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("elite_user")
    if (user) {
      const userData = JSON.parse(user)
      setCurrentUser(userData)
      if (userData.role === "CEO") {
        setAlreadyCEO(true)
      }
    }
  }, [])

  const handleBecomeCEO = () => {
    if (!currentUser) {
      alert("Você precisa estar logado para se tornar CEO")
      router.push("/auth/login")
      return
    }

    // Update user role to CEO
    const users = JSON.parse(localStorage.getItem("elite_users") || "[]")
    const updatedUsers = users.map((u: any) => {
      if (u.id === currentUser.id) {
        return { ...u, role: "CEO" }
      }
      return u
    })

    localStorage.setItem("elite_users", JSON.stringify(updatedUsers))

    // Update current user session
    const updatedUser = { ...currentUser, role: "CEO" }
    localStorage.setItem("elite_user", JSON.stringify(updatedUser))

    // Create admin session
    const session = {
      role: "CEO",
      timestamp: Date.now(),
      userId: currentUser.id,
    }
    localStorage.setItem("elite_admin_session", JSON.stringify(session))

    alert("Parabéns! Você agora é o CEO da Elite Community")
    router.push("/admin")
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-primary/20">
          <CardHeader className="text-center">
            <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
            <CardTitle>Faça login primeiro</CardTitle>
            <CardDescription>Você precisa estar logado para se tornar CEO</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/auth/login")} className="w-full">
              Ir para Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (alreadyCEO) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-primary/20">
          <CardHeader className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <CardTitle>Você já é CEO!</CardTitle>
            <CardDescription>Você já tem acesso total ao painel administrativo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button onClick={() => router.push("/admin")} className="w-full">
              Ir para Dashboard Admin
            </Button>
            <Button onClick={() => router.push("/")} variant="outline" className="w-full">
              Voltar para Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <Card className="w-full max-w-md relative z-10 border-primary/20 bg-card/95 backdrop-blur">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <Crown className="h-16 w-16 text-primary animate-glow" />
          </div>
          <CardTitle className="text-3xl font-bold text-primary">Tornar-se CEO</CardTitle>
          <CardDescription>Configure sua conta como CEO da Elite Community</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
            <p className="text-sm text-muted-foreground mb-2">Usuário atual:</p>
            <p className="font-bold text-lg">{currentUser.username}</p>
            <p className="text-sm text-muted-foreground">Cargo atual: {currentUser.role}</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-sm">Como CEO você terá:</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Acesso total ao painel administrativo
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Poder de gerenciar cargos de todos os usuários
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Visualizar estatísticas e análises do site
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Controle total sobre VIPs e Suporte Elite
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Acesso a todos os scripts disponíveis
              </li>
            </ul>
          </div>

          <Button onClick={handleBecomeCEO} className="w-full" size="lg">
            <Crown className="mr-2 h-5 w-5" />
            Confirmar e Tornar-se CEO
          </Button>

          <Button onClick={() => router.push("/")} variant="outline" className="w-full">
            Cancelar
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
