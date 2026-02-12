import { useState } from "react"
import Header from "../Header"
import HeroSection from "../HeroSection"
import StatsSection from "../StatsSection"
import BenefitsSection from "../BenefitsSection"
import HowItWorksSection from "../HowItWorksSection"
import CTASection from "../CTASection"
import Footer from "../Footer"
import RegistrationDialog from "../RegistrationDialog"

const Index = () => {
  const [formOpen, setFormOpen] = useState(false)
  const openForm = () => setFormOpen(true)
  return (
    <div className="min-h-screen bg-background">
      <Header onRegisterClick={openForm} />
      <HeroSection onRegisterClick={openForm} />
      <StatsSection />
      <BenefitsSection />
      <HowItWorksSection />
      <CTASection onRegisterClick={openForm} />
      <Footer />
      <RegistrationDialog open={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  )
}
export default Index
