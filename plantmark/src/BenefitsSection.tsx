import { motion } from "framer-motion"
import { TrendingUp, Eye, DollarSign, BarChart3, Users, Zap } from "lucide-react"

const ZeroCommissionBenefit: React.FC = () => (
  <>
    We send buyers directly to your website. <strong>You keep 100% of every sale - no middleman fees.</strong>
  </>
)

const benefits = [
  {
    icon: DollarSign,
    title: "Zero Commission",
    description: <ZeroCommissionBenefit />,
  },
  {
    icon: Eye,
    title: "Get Discovered",
    description: "Your plants appear in searches by thousands of buyers actively looking to purchase. No ads needed.",
  },
  {
    icon: TrendingUp,
    title: "Increase Sales",
    description: "Sellers on PlantPixel  increase online order.",
  },
  {
    icon: BarChart3,
    title: "Track Performance",
    description: "See which plants get the most views, clicks, and interest. Optimize your catalog with real data.",
  },
  {
    icon: Users,
    title: "Reach New Audiences",
    description: "Connect with collectors, landscapers, and enthusiasts who wouldn't find you otherwise.",
  },
  {
    icon: Zap,
    title: "Easy Setup",
    description: "Upload your catalog in minutes. We handle the indexing, search, and comparison for you.",
  },
]
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}
const BenefitsSection = () => (
  <section id="benefits" className="py-24">
    <div className="mx-auto max-w-6xl px-6">
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">Why nurseries choose PlantPixel</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Everything you need to grow your online presence and reach more plant buyers.</p>
      </div>
      <motion.div
        className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {benefits.map((b) => (
          <motion.div
            key={b.title}
            variants={item}
            className="group rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary/30"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <b.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">{b.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)
export default BenefitsSection
