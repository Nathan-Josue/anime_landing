import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import {ScrollImage} from "@/components/image/scrollimage";

export function CTASection() {
  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-background/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans mb-6 text-balance">
            Prêt à découvrir votre prochain personnage préféré ?
          </h2>
          <p className="text-lg lg:text-xl text-primary-foreground/90 mb-10 text-pretty leading-relaxed">
            Rejoignez des milliers de fans d'anime et accédez à notre collection exclusive d'illustrations
          </p>
            {/*
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 text-base px-8 h-12 group"
            >
              Commencer gratuitement
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 h-12 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              Voir les tarifs
            </Button>
          </div>
*/}
        </div>
          <ScrollImage/>


      </div>
    </section>
  )
}
