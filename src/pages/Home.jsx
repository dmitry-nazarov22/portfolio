import { PortfolioModel } from "../components/PortfolioModel"
import { Navbar } from "@/components/Navbar"
import { HeroSection } from "@/components/HeroSection"
import { AboutSection } from "../components/AboutSection"
import { SkillsSection } from "../components/SkillsSection"
import { ProjectSection } from "../components/ProjectSection"
import { ContactSection } from "../components/ContactsSection"
import { Footer } from "../components/Footer"
import { EducationSection } from "../components/EducationSection"

export const Home = () => {
    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            {/* Navbar */}
            <Navbar />
            {/* Main Content */}
            <main>
            <HeroSection />
            <AboutSection />
            <PortfolioModel />
            <ProjectSection />
            <SkillsSection />
            <EducationSection />
            <ContactSection />
            </main>
            {/* Footer */}
            <Footer/>
        </div>
    )
}
