"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { TextAnimate } from "@/components/ui/text-animate"

export function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden h-screen w-screen">
            {/* Background video */}
            <div className="absolute inset-0 -z-10">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/VID-20251003-WA0053.mp4" type="video/mp4"/>
                </video>
            </div>

            <div className="container mx-auto px-4 lg:px-8">
                <div className="max-w-5xl mx-auto text-center relative">
                    {/* Badge */}
                    <div className="text-white inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-in backdrop-blur-sm bg-black/40">
                        <Sparkles className="w-4 h-4 text-white"/>
                        <span className="text-sm font-bold">Nouvelle collection disponible</span>
                    </div>

                    {/* Main heading */}
                    <h1 className="flex justify-center items-center text-5xl sm:text-6xl lg:text-7xl xl:text-[18rem] font-bold font-sans mb-6 text-balance leading-tight animate-fade-in-up">
                        <TextAnimate animation="blurInUp" by="character" once className={"relative z-[40] text-white transformers"}>
                           SAK
                        </TextAnimate>
                        <TextAnimate animation="blurInUp" by="character" once className={"relative z-[9999] ml-2 text-white transformers"}>
                            INA
                        </TextAnimate>
                    </h1>

                    {/* Optional subheading in heading area */}
                    <p className="hidden"> {/* si tu veux un subheading ici */}
                        Une collection exclusive d'illustrations de personnages d'animé.
                    </p>
                </div>
            </div>

            {/* Subheading + CTA buttons */}
            <div className="z-20 absolute bottom-10 left-10 max-w-xl p-6 rounded-xl bg-black/40 backdrop-blur-sm text-left text-white">
                <p className="text-lg sm:text-xl text-gray-200 mb-6">
                    Une collection exclusive d'illustrations de personnages d'animé créées par des artistes talentueux
                    du monde entier
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                        size="lg"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-12 group"
                    >
                        Explorer la galerie
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"/>
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="text-base px-8 h-12 bg-transparent border-white/40 text-white hover:bg-white/10"
                    >
                        En savoir plus
                    </Button>
                </div>
            </div>
        </section>
    )
}
