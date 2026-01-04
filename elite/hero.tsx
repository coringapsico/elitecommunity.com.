"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, Code } from "lucide-react"

export function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm animate-slide-up">
            <Zap className="h-4 w-4 text-primary" />
            <span>Scripts Premium para FiveM</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-slide-up text-balance">
            Bem-vindo à{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-500">
              Elite Community
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up text-pretty">
            A comunidade exclusiva de scripts funcionais e premium para FiveM. Acesse conteúdo de qualidade baseado no
            seu cargo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Button size="lg" className="gap-2 group">
              Ver Scripts
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Shield className="h-4 w-4" />
              Sobre Nós
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            <div className="p-6 bg-card/50 border border-border rounded-lg backdrop-blur">
              <Code className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Scripts Funcionais</h3>
              <p className="text-sm text-muted-foreground">Todos os scripts são testados e 100% funcionais</p>
            </div>
            <div className="p-6 bg-card/50 border border-border rounded-lg backdrop-blur">
              <Shield className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Sistema de Cargos</h3>
              <p className="text-sm text-muted-foreground">Acesso exclusivo baseado no seu nível</p>
            </div>
            <div className="p-6 bg-card/50 border border-border rounded-lg backdrop-blur">
              <Zap className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Atualizações Constantes</h3>
              <p className="text-sm text-muted-foreground">Novos scripts adicionados regularmente</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
