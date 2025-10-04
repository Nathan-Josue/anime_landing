import { Palette, Zap, Users, Shield } from "lucide-react"

const features = [
  {
    icon: Palette,
    title: "Qualité Premium",
    description:
      "Des illustrations haute résolution créées par des artistes professionnels avec une attention aux détails exceptionnelle",
  },
  {
    icon: Zap,
    title: "Mises à jour régulières",
    description:
      "Nouvelle collection chaque semaine avec les derniers personnages et styles tendance de l'univers anime",
  },
  {
    icon: Users,
    title: "Communauté active",
    description: "Rejoignez une communauté passionnée de fans d'anime et partagez vos créations favorites",
  },
  {
    icon: Shield,
    title: "Licence commerciale",
    description: "Utilisez nos illustrations pour vos projets personnels et commerciaux en toute légalité",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans mb-4 text-balance">
            Pourquoi choisir <span className="text-primary">AnimeArt</span> ?
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            La plateforme de référence pour découvrir et collectionner des illustrations de personnages d'animé
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 lg:p-8 border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-sans mb-2 text-card-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
