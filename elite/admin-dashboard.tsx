"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Shield,
  Search,
  LogOut,
  Crown,
  Star,
  Sparkles,
  UserCheck,
  Eye,
  Clock,
  Upload,
  SettingsIcon,
  Package,
  MessageCircle,
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface User {
  id: number
  username: string
  email: string
  code: string
  role: string
  avatar: string
  joinedAt: string
}

interface AdminDashboardProps {
  onLogout: () => void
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

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [users, setUsers] = useState<User[]>([])
  const [searchCode, setSearchCode] = useState("")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [showUserDialog, setShowUserDialog] = useState(false)
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVisits: 0,
    ceoCount: 0,
    supportCount: 0,
    vipBlackCount: 0,
    vipPremiumCount: 0,
    memberCount: 0,
  })
  const [showPostScriptDialog, setShowPostScriptDialog] = useState(false)
  const [showSettingsDialog, setShowSettingsDialog] = useState(false)
  const [scriptForm, setScriptForm] = useState({
    name: "",
    description: "",
    category: "",
    access: "Script Free",
    downloadUrl: "",
  })
  const [discordLink, setDiscordLink] = useState("https://discord.gg/7dZgrenSNN")

  useEffect(() => {
    loadData()
    const savedLink = localStorage.getItem("elite_discord_link")
    if (savedLink) setDiscordLink(savedLink)
  }, [])

  const loadData = () => {
    const storedUsers = JSON.parse(localStorage.getItem("elite_users") || "[]")
    setUsers(storedUsers)

    const visits = JSON.parse(localStorage.getItem("elite_visits") || "[]")

    setStats({
      totalUsers: storedUsers.length,
      totalVisits: visits.length,
      ceoCount: storedUsers.filter((u: User) => u.role === "CEO").length,
      supportCount: storedUsers.filter((u: User) => u.role === "Suporte Elite").length,
      vipBlackCount: storedUsers.filter((u: User) => u.role === "VIP Black").length,
      vipPremiumCount: storedUsers.filter((u: User) => u.role === "VIP Premium").length,
      memberCount: storedUsers.filter((u: User) => u.role === ".gg/elitecommunity").length,
    })
  }

  const searchUser = () => {
    const user = users.find((u) => u.code === searchCode.toUpperCase())
    if (user) {
      setSelectedUser(user)
      setShowUserDialog(true)
    } else {
      alert("Usuário não encontrado com este código")
    }
  }

  const assignRole = (userId: number, newRole: string) => {
    if (newRole === "Suporte Elite") {
      const supportCount = users.filter((u) => u.role === "Suporte Elite").length
      if (supportCount >= 5) {
        alert("Limite de 5 Suportes Elite atingido!")
        return
      }
    }

    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    setUsers(updatedUsers)
    localStorage.setItem("elite_users", JSON.stringify(updatedUsers))

    if (selectedUser && selectedUser.id === userId) {
      setSelectedUser({ ...selectedUser, role: newRole })
    }

    const currentUser = JSON.parse(localStorage.getItem("elite_user") || "{}")
    if (currentUser.id === userId) {
      currentUser.role = newRole
      localStorage.setItem("elite_user", JSON.stringify(currentUser))
    }

    loadData()
    alert(`Cargo ${newRole} atribuído com sucesso!`)
  }

  const handlePostScript = () => {
    if (!scriptForm.name || !scriptForm.description || !scriptForm.category || !scriptForm.downloadUrl) {
      alert("Por favor, preencha todos os campos")
      return
    }

    const scripts = JSON.parse(localStorage.getItem("elite_scripts") || "[]")
    const newScript = {
      id: Date.now(),
      ...scriptForm,
      downloads: 0,
      postedAt: new Date().toISOString(),
    }
    scripts.push(newScript)
    localStorage.setItem("elite_scripts", JSON.stringify(scripts))

    alert("Script postado com sucesso!")
    setShowPostScriptDialog(false)
    setScriptForm({
      name: "",
      description: "",
      category: "",
      access: "Script Free",
      downloadUrl: "",
    })
  }

  const handleSaveDiscordLink = () => {
    localStorage.setItem("elite_discord_link", discordLink)
    alert("Link do Discord atualizado com sucesso!")
    setShowSettingsDialog(false)
  }

  const RoleIcon = ({ role }: { role: string }) => {
    const Icon = roleIcons[role as keyof typeof roleIcons] || UserCheck
    return <Icon className="h-4 w-4" />
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">Elite Community - CEO Panel</p>
            </div>
          </div>
          <Button onClick={onLogout} variant="outline" className="gap-2 bg-transparent">
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4">
            <TabsTrigger value="overview">
              <Eye className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="users">
              <Users className="h-4 w-4 mr-2" />
              Usuários
            </TabsTrigger>
            <TabsTrigger value="scripts">
              <Package className="h-4 w-4 mr-2" />
              Scripts
            </TabsTrigger>
            <TabsTrigger value="settings">
              <SettingsIcon className="h-4 w-4 mr-2" />
              Configurações
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-primary/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{stats.totalUsers}</div>
                  <p className="text-xs text-muted-foreground mt-1">Membros registrados</p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Visitas ao Site</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{stats.totalVisits}</div>
                  <p className="text-xs text-muted-foreground mt-1">Total de acessos</p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">VIP Black</CardTitle>
                  <Sparkles className="h-4 w-4 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-500">{stats.vipBlackCount}</div>
                  <p className="text-xs text-muted-foreground mt-1">Membros VIP Black</p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">VIP Premium</CardTitle>
                  <Star className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-500">{stats.vipPremiumCount}</div>
                  <p className="text-xs text-muted-foreground mt-1">Membros VIP Premium</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Distribuição de Cargos</CardTitle>
                <CardDescription>Visualização dos cargos atribuídos na comunidade</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="flex flex-col items-center gap-2 p-4 bg-secondary rounded-lg">
                    <Crown className="h-8 w-8 text-yellow-500" />
                    <div className="text-2xl font-bold">{stats.ceoCount}</div>
                    <div className="text-xs text-muted-foreground text-center">CEO</div>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 bg-secondary rounded-lg">
                    <Shield className="h-8 w-8 text-blue-500" />
                    <div className="text-2xl font-bold">{stats.supportCount}/5</div>
                    <div className="text-xs text-muted-foreground text-center">Suporte Elite</div>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 bg-secondary rounded-lg">
                    <Sparkles className="h-8 w-8 text-purple-500" />
                    <div className="text-2xl font-bold">{stats.vipBlackCount}</div>
                    <div className="text-xs text-muted-foreground text-center">VIP Black</div>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 bg-secondary rounded-lg">
                    <Star className="h-8 w-8 text-red-500" />
                    <div className="text-2xl font-bold">{stats.vipPremiumCount}</div>
                    <div className="text-xs text-muted-foreground text-center">VIP Premium</div>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 bg-secondary rounded-lg">
                    <UserCheck className="h-8 w-8 text-gray-500" />
                    <div className="text-2xl font-bold">{stats.memberCount}</div>
                    <div className="text-xs text-muted-foreground text-center">Membros</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Buscar Usuário</CardTitle>
                <CardDescription>Digite o código do usuário para gerenciar seus cargos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    placeholder="Digite o código (ex: EC-ABC123XYZ)"
                    value={searchCode}
                    onChange={(e) => setSearchCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={searchUser} className="gap-2">
                    <Search className="h-4 w-4" />
                    Buscar
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Todos os Usuários</CardTitle>
                <CardDescription>Lista completa de membros da comunidade</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-3">
                    {users.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors cursor-pointer"
                        onClick={() => {
                          setSelectedUser(user)
                          setShowUserDialog(true)
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
                            <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold">{user.username}</div>
                            <div className="text-sm text-muted-foreground">{user.code}</div>
                          </div>
                        </div>
                        <Badge className={`${roleColors[user.role as keyof typeof roleColors]} text-white`}>
                          <RoleIcon role={user.role} />
                          <span className="ml-1">{user.role}</span>
                        </Badge>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scripts" className="space-y-6">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Gerenciar Scripts</CardTitle>
                <CardDescription>Poste novos scripts e gerencie o acesso por categoria</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => setShowPostScriptDialog(true)} className="w-full gap-2">
                  <Upload className="h-4 w-4" />
                  Postar Novo Script
                </Button>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Scripts Postados</CardTitle>
                <CardDescription>Lista de todos os scripts disponíveis</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-3">
                    {JSON.parse(localStorage.getItem("elite_scripts") || "[]").map((script: any) => (
                      <div key={script.id} className="p-4 bg-secondary rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold">{script.name}</h4>
                            <p className="text-sm text-muted-foreground">{script.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="outline">{script.category}</Badge>
                              <Badge
                                className={
                                  script.access === "Script Free"
                                    ? "bg-green-500 text-white"
                                    : script.access === "VIP Black"
                                      ? "bg-purple-500 text-white"
                                      : "bg-red-500 text-white"
                                }
                              >
                                {script.access}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground">{script.downloads} downloads</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Configurações do Discord</CardTitle>
                <CardDescription>Gerencie o link de convite da comunidade</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="discord-link">Link do Discord</Label>
                  <Input
                    id="discord-link"
                    value={discordLink}
                    onChange={(e) => setDiscordLink(e.target.value)}
                    placeholder="https://discord.gg/..."
                  />
                </div>
                <Button onClick={handleSaveDiscordLink} className="w-full gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Salvar Link do Discord
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Gerenciar Usuário</DialogTitle>
            <DialogDescription>Atribuir ou modificar cargos do usuário</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={selectedUser.avatar || "/placeholder.svg"} alt={selectedUser.username} />
                  <AvatarFallback>{selectedUser.username[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="text-xl font-bold">{selectedUser.username}</div>
                  <div className="text-sm text-muted-foreground">{selectedUser.email}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    <Clock className="inline h-3 w-3 mr-1" />
                    Entrou em {new Date(selectedUser.joinedAt).toLocaleDateString("pt-BR")}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium">Código do Usuário</div>
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg font-mono text-center text-lg">
                  {selectedUser.code}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium">Cargo Atual</div>
                <Badge
                  className={`${roleColors[selectedUser.role as keyof typeof roleColors]} text-white w-full justify-center py-2`}
                >
                  <RoleIcon role={selectedUser.role} />
                  <span className="ml-2">{selectedUser.role}</span>
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium mb-3">Atribuir Novo Cargo</div>
                <div className="grid grid-cols-1 gap-2">
                  <Button
                    variant="outline"
                    className="justify-start gap-2 bg-transparent"
                    onClick={() => assignRole(selectedUser.id, "CEO")}
                    disabled={selectedUser.role === "CEO"}
                  >
                    <Crown className="h-4 w-4 text-yellow-500" />
                    CEO
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 bg-transparent"
                    onClick={() => assignRole(selectedUser.id, "Suporte Elite")}
                    disabled={selectedUser.role === "Suporte Elite"}
                  >
                    <Shield className="h-4 w-4 text-blue-500" />
                    Suporte Elite (Máx. 5)
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 bg-transparent"
                    onClick={() => assignRole(selectedUser.id, "VIP Black")}
                    disabled={selectedUser.role === "VIP Black"}
                  >
                    <Sparkles className="h-4 w-4 text-purple-500" />
                    VIP Black
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 bg-transparent"
                    onClick={() => assignRole(selectedUser.id, "VIP Premium")}
                    disabled={selectedUser.role === "VIP Premium"}
                  >
                    <Star className="h-4 w-4 text-red-500" />
                    VIP Premium
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start gap-2 bg-transparent"
                    onClick={() => assignRole(selectedUser.id, ".gg/elitecommunity")}
                    disabled={selectedUser.role === ".gg/elitecommunity"}
                  >
                    <UserCheck className="h-4 w-4 text-gray-500" />
                    .gg/elitecommunity
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showPostScriptDialog} onOpenChange={setShowPostScriptDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Postar Novo Script</DialogTitle>
            <DialogDescription>Adicione um novo script à comunidade</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="script-name">Nome do Script</Label>
              <Input
                id="script-name"
                placeholder="Ex: Sistema de Garagem Avançado"
                value={scriptForm.name}
                onChange={(e) => setScriptForm({ ...scriptForm, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="script-description">Descrição</Label>
              <Textarea
                id="script-description"
                placeholder="Descreva o que o script faz..."
                value={scriptForm.description}
                onChange={(e) => setScriptForm({ ...scriptForm, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="script-category">Categoria</Label>
              <Input
                id="script-category"
                placeholder="Ex: Veículos, UI/UX, Gameplay, etc."
                value={scriptForm.category}
                onChange={(e) => setScriptForm({ ...scriptForm, category: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="script-access">Nível de Acesso</Label>
              <Select
                value={scriptForm.access}
                onValueChange={(value) => setScriptForm({ ...scriptForm, access: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o nível de acesso" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Script Free">Script Free (Todos têm acesso)</SelectItem>
                  <SelectItem value="VIP Premium">VIP Premium</SelectItem>
                  <SelectItem value="VIP Black">VIP Black</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="script-download">Link de Download</Label>
              <Input
                id="script-download"
                placeholder="https://..."
                value={scriptForm.downloadUrl}
                onChange={(e) => setScriptForm({ ...scriptForm, downloadUrl: e.target.value })}
              />
            </div>
            <Button onClick={handlePostScript} className="w-full gap-2">
              <Upload className="h-4 w-4" />
              Postar Script
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
