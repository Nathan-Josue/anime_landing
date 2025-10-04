// pages/api/images.ts
import fs from "fs"
import path from "path"
import type { NextApiRequest, NextApiResponse } from "next"

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    try {
        const imagesDir = path.join(process.cwd(), "public/perso")

        // Liste les fichiers
        const files = fs.readdirSync(imagesDir).filter(file =>
            /\.(png|jpe?g|gif|webp)$/i.test(file) // seulement images
        )

        // Crée les chemins accessibles par le navigateur
        const images = files.map(file => `/perso/${file}`)

        res.status(200).json(images)
    } catch (error) {
        console.error("Erreur API images:", error)
        res.status(500).json({ error: "Impossible de charger les images" })
    }
}
