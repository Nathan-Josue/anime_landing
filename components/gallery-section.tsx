"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"

const categories = ["Tous", "Shonen", "Shojo", "Seinen", "Mecha", "Fantasy"]

const galleryItems = [
    { title: "Guerrier Samouraï", category: "Seinen", image: "/anime-samurai-warrior-character.jpg" },
    { title: "Magical Girl", category: "Shojo", image: "/anime-magical-girl-character.jpg" },
    { title: "Ninja Moderne", category: "Shonen", image: "/anime-modern-ninja-character.jpg" },
    { title: "Pilote Mecha", category: "Mecha", image: "/anime-mecha-pilot-character.jpg" },
    { title: "Elfe Mystique", category: "Fantasy", image: "/anime-elf-fantasy-character.jpg" },
    { title: "Héros Scolaire", category: "Shonen", image: "/anime-school-hero-character.jpg" },
]

export function GallerySection() {
    const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
    const [visibleImages, setVisibleImages] = useState<Set<number>>(new Set())
    const imageRefs = useRef<(HTMLDivElement | null)[]>([])

    const handleImageLoad = (index: number) => {
        setLoadedImages((prev) => new Set(prev).add(index))
    }

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(entry.target.getAttribute("data-index"))
                        setVisibleImages((prev) => new Set(prev).add(index))
                    }
                })
            },
            { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
        )

        imageRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref)
        })

        return () => observer.disconnect()
    }, [])

    return (
        <section id="gallery" className="py-20 lg:py-32">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans mb-4 text-balance">
                        Explorez notre <span className="text-primary">collection</span>
                    </h2>
                    <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                        Des milliers d'illustrations de personnages d'animé à découvrir
                    </p>
                </div>

                {/* Category filters */}
                <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={category === "Tous" ? "default" : "outline"}
                            className={category === "Tous" ? "bg-primary text-primary-foreground" : ""}
                        >
                            {category}
                        </Button>
                    ))}
                </div>

                {/* Grid Bento */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
                    {galleryItems.map((item, index) => {
                        const bentoSizes = [
                            "col-span-2 row-span-2", // Large square
                            "col-span-1 row-span-1", // Small
                            "col-span-1 row-span-2", // Tall
                            "col-span-2 row-span-1", // Wide
                            "col-span-1 row-span-1", // Small
                            "col-span-1 row-span-1", // Small
                        ]

                        return (
                            <div
                                key={index}
                                ref={(el) => (imageRefs.current[index] = el)}
                                data-index={index}
                                className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 
                ${visibleImages.has(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${bentoSizes[index]}`}
                                style={{
                                    transitionDelay: visibleImages.has(index) ? `${(index % 3) * 100}ms` : "0ms",
                                }}
                            >
                                <img
                                    src={item.image || "/placeholder.svg"}
                                    alt={item.title}
                                    onLoad={() => handleImageLoad(index)}
                                    className="w-full h-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <div className="text-xs font-medium text-accent mb-2">{item.category}</div>
                                        <h3 className="text-xl font-bold text-background">{item.title}</h3>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="text-center mt-12">
                    <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
                        Voir toute la collection
                    </Button>
                </div>
            </div>
        </section>
    )
}
