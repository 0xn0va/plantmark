import { motion } from "framer-motion"
const stats = [
  { value: "10,000+", label: "Active Plant Buyers" },
  { value: "10+", label: "Growers Listed" },
  { value: "50,000+", label: "Plants Cataloged" },
  { value: "0%", label: "Commission Fees" },
]
const StatsSection = () => (
  <section className="py-20">
    <div className="mx-auto max-w-5xl px-6">
      <motion.div
        className="grid grid-cols-2 gap-8 md:grid-cols-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-heading text-4xl font-bold text-primary">{s.value}</div>
            <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
)
export default StatsSection
