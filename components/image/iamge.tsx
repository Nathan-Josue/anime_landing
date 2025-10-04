/* eslint-disable @next/next/no-img-element */
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { ThumbsUpIcon, ThumbsDownIcon } from "lucide-react";

const totalImages = 24;
const images = Array.from({ length: totalImages }, (_, i) => `/perso/_ (${i + 1}).jpeg`);

const categories = ["Tous", "Shonen", "Shojo", "Seinen", "Mecha", "Fantasy"];

export function BlurFadeDemo() {
    return (
        <section id="photos" className="py-20 lg:py-32">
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

                <div className="columns-2 gap-4 sm:columns-4">
                    {images.map((imageUrl, idx) => (
                        <BlurFade key={imageUrl} delay={0.25 + idx * 0.05} inView>
                            <div className="relative mb-7 w-full rounded-lg overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer">
                                <img
                                    className="w-full rounded-lg object-contain"
                                    src={imageUrl}
                                    alt={`Illustration ${idx + 1}`}
                                />
                                {/* Vote buttons overlay */}
                                {/*<div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-black/50 rounded-full px-3 py-1">
                                    <button className="flex items-center gap-1 text-green-500 hover:text-green-400 transition-colors">
                                        <ThumbsUpIcon className="w-5 h-5" />
                                        <span>0</span>
                                    </button>
                                    <button className="flex items-center gap-1 text-red-500 hover:text-red-400 transition-colors">
                                        <ThumbsDownIcon className="w-5 h-5" />
                                        <span>0</span>
                                    </button>
                                </div>*/}
                            </div>
                        </BlurFade>
                    ))}
                </div>
            </div>
        </section>
    );
}
