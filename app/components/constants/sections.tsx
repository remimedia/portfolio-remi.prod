import { Badge } from "../ui/badge"
import { Camera, Sparkles, Video, Megaphone, Instagram, Youtube } from "lucide-react"

export const sections = [
  {
    id: "hero",
    subtitle: (
      <Badge variant="outline" className="glass text-white border-white/30 px-4 py-2 text-sm">
        ✨ Disponible 2025
      </Badge>
    ),
    title: "Capturez l'instant, racontez l'histoire.",
    showButton: true,
    buttonText: "Voir mon travail",
  },
  {
    id: "about",
    title: "Mon Approche",
    content:
      "Passionné de photo et de vidéo, je capture vos moments avec simplicité et authenticité. J'aime créer des images qui racontent une histoire, sans artifice.",
  },
  {
    id: "services",
    title: "Mes Services",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mt-12">
        <div className="group glass rounded-3xl p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-orange-500/30">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Portrait</h3>
          <p className="text-neutral-300 leading-relaxed">
            Portraits personnels et professionnels qui capturent votre essence
          </p>
        </div>

        <div className="group glass rounded-3xl p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-orange-500/30">
          <div className="bg-gradient-to-br from-orange-600 to-orange-700 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Créatif</h3>
          <p className="text-neutral-300 leading-relaxed">
            Projets artistiques et conceptuels pour exprimer votre vision
          </p>
        </div>

        <div className="group glass rounded-3xl p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-orange-500/30">
          <div className="bg-gradient-to-br from-orange-500 to-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Video className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Captation événement</h3>
          <p className="text-neutral-300 leading-relaxed">Couverture photo et vidéo de vos moments importants</p>
        </div>

        <div className="group glass rounded-3xl p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-orange-500/30">
          <div className="bg-gradient-to-br from-red-500 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Megaphone className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Réalisation de publicité</h3>
          <p className="text-neutral-300 leading-relaxed">Contenu promotionnel et publicitaire percutant</p>
        </div>
      </div>
    ),
  },
  {
    id: "gallery",
    title: "Galerie",
    isGallery: true,
  },
  {
    id: "portfolio",
    title: "Réalisations",
    content: (
      <div className="flex flex-col gap-8 items-center mt-8">
        <p className="text-xl text-neutral-300">Retrouvez mon travail sur :</p>
        <div className="flex flex-wrap gap-6 justify-center max-w-4xl">
          <a
            href="https://instagram.com/remi.prod"
            target="_blank"
            rel="noopener noreferrer"
            className="group glass px-10 py-6 rounded-2xl hover:bg-gradient-to-br hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/30 flex items-center gap-4 min-w-[280px]"
          >
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Instagram className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <div className="text-sm text-neutral-400">Instagram</div>
              <div className="font-semibold text-white">@remi.prod</div>
            </div>
          </a>

          <a
            href="https://tiktok.com/@remi.prod"
            target="_blank"
            rel="noopener noreferrer"
            className="group glass px-10 py-6 rounded-2xl hover:bg-gradient-to-br hover:from-cyan-500/20 hover:to-blue-500/20 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/30 flex items-center gap-4 min-w-[280px]"
          >
            <div className="bg-gradient-to-br from-cyan-500 to-blue-500 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-2xl">🎵</span>
            </div>
            <div className="text-left">
              <div className="text-sm text-neutral-400">TikTok</div>
              <div className="font-semibold text-white">@remi.prod</div>
            </div>
          </a>

          <a
            href="https://youtube.com/@remi.production"
            target="_blank"
            rel="noopener noreferrer"
            className="group glass px-10 py-6 rounded-2xl hover:bg-gradient-to-br hover:from-red-500/20 hover:to-rose-500/20 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-red-500/30 flex items-center gap-4 min-w-[280px]"
          >
            <div className="bg-gradient-to-br from-red-500 to-rose-500 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Youtube className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <div className="text-sm text-neutral-400">YouTube</div>
              <div className="font-semibold text-white">@remi.production</div>
            </div>
          </a>
        </div>
      </div>
    ),
  },
  {
    id: "contact",
    title: "Travaillons Ensemble",
    content: "Une idée de projet photo ou vidéo ? Contactez-moi pour en discuter et créer quelque chose ensemble.",
    showButton: true,
    buttonText: "Me Contacter",
  },
]
