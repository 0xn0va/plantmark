import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import heroImage from "./assets/hero-nursery.jpg"

interface HeroSectionProps {
  onRegisterClick: () => void
}

const HeroSection = ({ onRegisterClick }: HeroSectionProps) => (
  <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-16">
    <div className="absolute inset-0">
      <img src={heroImage} alt="" className="h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
    </div>
    <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          For Nurseries & Growers
        </span>
        <h1 className="mt-6 font-heading text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Reach thousands of
          <span className="text-primary"> plant buyers</span> online
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          PlantPixel connects your nursery with passionate plant collectors actively searching for exactly what you grow. List your catalog, get
          discovered, and sell more.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={onRegisterClick}
            className="group flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
          >
            Become a Seller
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <a href="#benefits" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Learn more ↓
          </a>
        </div>
      </motion.div>
    </div>
  </section>
)
export default HeroSection
