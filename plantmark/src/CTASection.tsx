import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

interface CTASectionProps {
  onRegisterClick: () => void
}

const CTASection = ({ onRegisterClick }: CTASectionProps) => (
  <section id="register" className="py-24">
    <div className="mx-auto max-w-4xl px-6">
      <motion.div
        className="overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-12 text-center md:p-16"
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">Ready to grow your sales?</h2>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          Join hundreds of nurseries already reaching new customers through PlantPixel. It's free to get started!
        </p>
        <button
          onClick={onRegisterClick}
          className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
        >
          Register Your Nursery
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </motion.div>
    </div>
  </section>
)
export default CTASection
