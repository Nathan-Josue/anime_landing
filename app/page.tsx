"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { GallerySection } from "@/components/gallery-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {BlurFadeDemo} from "@/components/image/iamge";
import {ScrollImage} from "@/components/image/scrollimage";

export default function Home() {
    const scrollY = useScrollAnimation()

    const opacity = Math.max(0, 1 - scrollY / 500)
    const scale = Math.max(0.8, 1 - scrollY / 1000)
    const translateY = scrollY * 0.5

    // État pour l'animation d'apparition
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => setLoaded(true), 100) // petit delay pour l'animation
        return () => clearTimeout(timer)
    }, [])

    return (
        <main className="min-h-screen relative">
            {/* Image animée */}
            <div className="relative">
                <img
                    src="/bg/image 1.png"
                    alt="Preview"
                    className={`
            fixed top-24 left-1/2 max-w-xl w-full h-auto object-contain rounded-lg z-50 
            transition-all duration-700 ease-out pointer-events-none
            ${loaded ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}
          `}
                    style={{
                        transform: `translateX(-50%) translateY(${translateY}px) scale(${scale})`,
                        opacity, // garde le scroll opacity
                    }}
                />
            </div>

            <Header />
            <HeroSection />
            {/*<FeaturesSection />*/}
            <BlurFadeDemo />
            <CTASection />
            <Footer />
        </main>
    )
}
