"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Lock, Star, Sparkles, Gift } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ScriptShowcaseProps {
  userRole: string
}

const roleHierarchy = {
  CEO: 5,
  "Suporte Elite": 4,
  "VIP Black": 3,
  "VIP Premium": 2,
  ".gg/elitecommunity": 1,
}

export function ScriptShowcase({ userRole }: ScriptShowcaseProps) {
  const [scripts, setScripts] = useState<any[]>([])
  const userLevel = roleHierarchy[userRole as keyof typeof roleHierarchy] || 1

  useEffect(() => {
    const storedScripts = JSON.parse(localStorage.getItem("elite_scripts") || "[]")
    setScripts(storedScripts)
  }, [])

  const hasAccess = (scriptAccess: string) => {
    if (scriptAccess === "Script Free") return true

    const accessLevels: Record<string, number> = {
      "Script Free": 1,
      "VIP Premium": 2,
      "VIP Black": 3,
    }

    return userLevel >= accessLevels[scriptAccess]
  }

  const freeScripts = scripts.filter((s) => s.access === "Script Free")
  const vipBlackScripts = scripts.filter((s) => s.access === "VIP Black")
  const vipPremiumScripts = scripts.filter((s) => s.access === "VIP Premium")

  const getIcon = (category: string) => {
    const icons: Record<string, string> = {
      Veículos: "🚗",
      "UI/UX": "🎨",
      Gameplay: "🎮",
      Core: "⚙️",
      Imóveis: "🏠",
      Economia: "💰",
      Customização: "👕",
      Ambiente: "🌤️",
    }
    return icons[category] || "📦"
  }

  const handleDownload = (script: any) => {
    const updatedScripts = scripts.map((s) => (s.id === script.id ? { ...s, downloads: s.downloads + 1 } : s))
    localStorage.setItem("elite_scripts", JSON.stringify(updatedScripts))
    setScripts(updatedScripts)

    // Open download link
    if (script.downloadUrl) {
      window.open(script.downloadUrl, "_blank")
    }
  }

  return (
    <section id="scripts" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Scripts Disponíveis</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Acesse scripts exclusivos baseados no seu cargo. Scripts Free estão disponíveis para todos!
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8">
            <TabsTrigger value="all">Todos</TabsTrigger>
            <TabsTrigger value="free">
              <Gift className="h-4 w-4 mr-2" />
              Free
            </TabsTrigger>
            <TabsTrigger value="vip-black">
              <Sparkles className="h-4 w-4 mr-2" />
              VIP Black
            </TabsTrigger>
            <TabsTrigger value="vip-premium">
              <Star className="h-4 w-4 mr-2" />
              VIP Premium
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-8">
            {freeScripts.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Gift className="h-5 w-5 text-green-500" />
                  <h3 className="text-2xl font-bold">Scripts Free</h3>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">Grátis para Todos</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {freeScripts.map((script) => (
                    <Card key={script.id} className="border-green-500/20 hover:border-green-500/40 transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="text-3xl mb-2">{getIcon(script.category)}</div>
                          <Badge variant="outline">{script.category}</Badge>
                        </div>
                        <CardTitle className="text-lg">{script.name}</CardTitle>
                        <CardDescription>{script.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{script.downloads} downloads</span>
                          <Button size="sm" onClick={() => handleDownload(script)}>
                            <Download className="h-4 w-4 mr-2" />
                            Baixar
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* VIP Black Scripts */}
            {vipBlackScripts.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  <h3 className="text-2xl font-bold">VIP Black Scripts</h3>
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">Premium</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vipBlackScripts.map((script) => (
                    <Card
                      key={script.id}
                      className="border-primary/20 hover:border-primary/40 transition-colors relative"
                    >
                      {!hasAccess("VIP Black") && (
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
                          <div className="text-center">
                            <Lock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Requer VIP Black</p>
                          </div>
                        </div>
                      )}
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="text-3xl mb-2">{getIcon(script.category)}</div>
                          <Badge variant="outline">{script.category}</Badge>
                        </div>
                        <CardTitle className="text-lg">{script.name}</CardTitle>
                        <CardDescription>{script.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{script.downloads} downloads</span>
                          <Button size="sm" disabled={!hasAccess("VIP Black")} onClick={() => handleDownload(script)}>
                            <Download className="h-4 w-4 mr-2" />
                            Baixar
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* VIP Premium Scripts */}
            {vipPremiumScripts.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Star className="h-5 w-5 text-red-500" />
                  <h3 className="text-2xl font-bold">VIP Premium Scripts</h3>
                  <Badge className="bg-gradient-to-r from-red-500 to-rose-500 text-white">Standard</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vipPremiumScripts.map((script) => (
                    <Card
                      key={script.id}
                      className="border-primary/20 hover:border-primary/40 transition-colors relative"
                    >
                      {!hasAccess("VIP Premium") && (
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
                          <div className="text-center">
                            <Lock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Requer VIP Premium</p>
                          </div>
                        </div>
                      )}
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="text-3xl mb-2">{getIcon(script.category)}</div>
                          <Badge variant="outline">{script.category}</Badge>
                        </div>
                        <CardTitle className="text-lg">{script.name}</CardTitle>
                        <CardDescription>{script.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{script.downloads} downloads</span>
                          <Button size="sm" disabled={!hasAccess("VIP Premium")} onClick={() => handleDownload(script)}>
                            <Download className="h-4 w-4 mr-2" />
                            Baixar
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="free">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {freeScripts.map((script) => (
                <Card key={script.id} className="border-green-500/20 hover:border-green-500/40 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="text-3xl mb-2">{getIcon(script.category)}</div>
                      <Badge variant="outline">{script.category}</Badge>
                    </div>
                    <CardTitle className="text-lg">{script.name}</CardTitle>
                    <CardDescription>{script.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{script.downloads} downloads</span>
                      <Button size="sm" onClick={() => handleDownload(script)}>
                        <Download className="h-4 w-4 mr-2" />
                        Baixar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="vip-black">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {vipBlackScripts.map((script) => (
                <Card
                  key={script.id}
                  className="border-purple-500/20 hover:border-purple-500/40 transition-colors relative"
                >
                  {!hasAccess("VIP Black") && (
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
                      <div className="text-center">
                        <Lock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Requer VIP Black</p>
                      </div>
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="text-3xl mb-2">{getIcon(script.category)}</div>
                      <Badge variant="outline">{script.category}</Badge>
                    </div>
                    <CardTitle className="text-lg">{script.name}</CardTitle>
                    <CardDescription>{script.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{script.downloads} downloads</span>
                      <Button size="sm" disabled={!hasAccess("VIP Black")} onClick={() => handleDownload(script)}>
                        <Download className="h-4 w-4 mr-2" />
                        Baixar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="vip-premium">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {vipPremiumScripts.map((script) => (
                <Card key={script.id} className="border-red-500/20 hover:border-red-500/40 transition-colors relative">
                  {!hasAccess("VIP Premium") && (
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
                      <div className="text-center">
                        <Lock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Requer VIP Premium</p>
                      </div>
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="text-3xl mb-2">{getIcon(script.category)}</div>
                      <Badge variant="outline">{script.category}</Badge>
                    </div>
                    <CardTitle className="text-lg">{script.name}</CardTitle>
                    <CardDescription>{script.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{script.downloads} downloads</span>
                      <Button size="sm" disabled={!hasAccess("VIP Premium")} onClick={() => handleDownload(script)}>
                        <Download className="h-4 w-4 mr-2" />
                        Baixar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
