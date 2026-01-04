import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Crown, Shield, Sparkles, Star, Users, Zap } from "lucide-react"

const features = [
  {
    icon: Crown,
    title: "Sistema de Cargos",
    description: "5 níveis de acesso: CEO, Suporte Elite, VIP Black, VIP Premium e Membros",
  },
  {
    icon: Shield,
    title: "Scripts Seguros",
    description: "Todos os scripts são verificados e testados pela equipe Elite",
  },
  {
    icon: Sparkles,
    title: "Conteúdo Exclusivo",
    description: "Acesso a scripts premium baseado no seu cargo",
  },
  {
    icon: Star,
    title: "Suporte Dedicado",
    description: "Equipe de suporte pronta para ajudar membros VIP",
  },
  {
    icon: Users,
    title: "Comunidade Ativa",
    description: "Junte-se a centenas de desenvolvedores FiveM",
  },
  {
    icon: Zap,
    title: "Atualizações Rápidas",
    description: "Novos scripts e atualizações frequentes",
  },
]

export function Features() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher a Elite Community?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferecemos a melhor experiência para desenvolvedores FiveM com sistema de cargos exclusivo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <feature.icon className="h-10 w-10 text-primary mb-4" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
