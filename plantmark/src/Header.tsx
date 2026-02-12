import { Leaf } from "lucide-react"

interface HeaderProps {
  onRegisterClick: () => void
}

const Header = ({ onRegisterClick }: HeaderProps) => (
  <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <a href="/" className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
          <Leaf className="h-5 w-5 text-primary" />
        </div>
        <span className="font-heading text-lg font-semibold text-foreground">PlantPixel</span>
      </a>
      <nav className="flex items-center gap-6">
        <a href="#benefits" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Benefits
        </a>
        <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          How It Works
        </a>

        <button
          onClick={onRegisterClick}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Join PlantPixel
        </button>
      </nav>
    </div>
  </header>
)
export default Header
