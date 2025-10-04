import { Button } from "@/components/ui/button"

export function Header() {
  return (
      <header className="fixed top-0 left-0 right-0 z-50 text-white">
          <div
              className="mt-5 mx-auto px-4 lg:px-8 bg-black/40 backdrop-blur-sm rounded-2xl cursor-pointer"
              style={{
                  width: "60rem",
                  transition: "width 0.5s ease-in-out",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.width = "80rem")}
              onMouseLeave={(e) => (e.currentTarget.style.width = "60rem")}
          >
              {/* contenu */}
              <div className="flex items-center justify-between h-16 lg:h-20">
                  <div className="flex items-center gap-2">
                      <div className="text-2xl font-bold font-sans">
                          <span className="text-white transformers">SAKINA</span>
                      </div>
                  </div>

                  <nav className="hidden md:flex items-center gap-8">
                      <a href="#gallery" className="text-sm font-medium text-white hover:text-white hover:scale-105 hover:font-bold transition-transform duration-300 ease-in-out">
                          Galerie
                      </a>
                      <a href="#features" className="text-sm font-medium text-white hover:text-white hover:scale-105 hover:font-bold transition-transform duration-300 ease-in-out">
                          Fonctionnalités
                      </a>
                      <a href="#about" className="text-sm font-medium text-white hover:text-white hover:scale-105 hover:font-bold transition-transform duration-300 ease-in-out">
                          À propos
                      </a>
                      <a href="#contact" className="text-sm font-medium text-white hover:text-white hover:scale-105 hover:font-bold transition-transform duration-300 ease-in-out">
                          Contact
                      </a>
                  </nav>

              </div>
          </div>
      </header>
  )
}
