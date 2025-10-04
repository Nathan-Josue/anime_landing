import {
    ScrollVelocityContainer,
    ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity";

const totalImages = 20; // nombre total d'images
const allImages = Array.from({ length: totalImages }, (_, i) => `/perso/_ (${i + 1}).jpeg`);

// Diviser les images en deux moitiés
const midIndex = Math.ceil(allImages.length / 2);
const IMAGES_ROW_A = allImages.slice(0, midIndex);
const IMAGES_ROW_B = allImages.slice(midIndex);

export function ScrollImage() {
    return (
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-8">
            <ScrollVelocityContainer className="w-full">
                {/* Ligne A */}
                <ScrollVelocityRow baseVelocity={6} direction={1} className="py-4">
                    {IMAGES_ROW_A.map((src, idx) => (
                        <img
                            key={idx}
                            src={src}
                            alt={`Image ${idx + 1}`}
                            width={240}
                            loading="lazy"
                            decoding="async"
                            className="mx-4 inline-block w-60 h-auto rounded-lg object-cover shadow-sm"
                        />
                    ))}
                </ScrollVelocityRow>

                {/* Ligne B */}
                <ScrollVelocityRow baseVelocity={6} direction={-1} className="py-4">
                    {IMAGES_ROW_B.map((src, idx) => (
                        <img
                            key={idx}
                            src={src}
                            alt={`Image ${midIndex + idx + 1}`}
                            width={240}
                            loading="lazy"
                            decoding="async"
                            className="mx-4 inline-block w-60 h-auto rounded-lg object-cover shadow-sm"
                        />
                    ))}
                </ScrollVelocityRow>
            </ScrollVelocityContainer>

            {/* Effet de dégradé */}
            <div className="from-black pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r backdrop-blur-sm"></div>
            <div className="from-black pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l backdrop-blur-sm"></div>
        </div>
    );
}
