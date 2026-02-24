import { Navbar } from "@/components/navbar"
import { SectionHome } from "@/components/section-home"
import { SectionAbout } from "@/components/section-about"
import { SectionWorks } from "@/components/section-works"
import { SectionFeedback } from "@/components/section-feedback"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <SectionHome />
      <SectionAbout />
      <SectionWorks />
      <SectionFeedback />
      <Footer />
    </main>
  )
}
