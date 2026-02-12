import { Leaf } from "lucide-react"
const Footer = () => (
  <footer className="border-t border-border bg-secondary py-12">
    <div className="mx-auto max-w-6xl px-6">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
            <Leaf className="h-5 w-5 text-primary" />
          </div>
          <span className="font-heading text-lg font-semibold text-foreground">PlantPixel</span>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="transition-colors hover:text-foreground">
            Our Mission
          </a>
          <a href="#" className="transition-colors hover:text-foreground">
            Support
          </a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">© 2025 PlantPixel. All rights reserved.</p>
    </div>
  </footer>
)
export default Footer
