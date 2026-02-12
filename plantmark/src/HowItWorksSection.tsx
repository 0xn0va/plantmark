import { motion } from "framer-motion"
const steps = [
  { number: "01", title: "Create Your Account", description: "Sign up for free and tell us about your nursery." },
  { number: "02", title: "Upload Your Catalog", description: "We added your plants with photos, prices, and availability - no need to worry." },
  { number: "03", title: "Get Found by Buyers", description: "Your listings appear in searches. Buyers click through to your site to purchase." },
]
const HowItWorksSection = () => (
  <section id="how-it-works" className="border-y border-border bg-secondary py-24">
    <div className="mx-auto max-w-5xl px-6">
      <h2 className="text-center font-heading text-3xl font-bold text-foreground md:text-4xl">How it works</h2>
      <div className="mt-16 grid gap-12 md:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="text-center"
          >
            <span className="font-heading text-5xl font-bold text-primary/20">{s.number}</span>
            <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)
export default HowItWorksSection
