import { useEffect, useRef, useState } from "react"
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
    const rotationRef = useRef(0)
    const [autoRotate, setAutoRotate] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    useEffect(() => {
        const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
        const handleChange = () => {
            if (preference.matches) setAutoRotate(false)
        }
        preference.addEventListener("change", handleChange)
        return () => preference.removeEventListener("change", handleChange)
    }, [])
    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            {/* Navbar */}
            <Navbar />
            {/* Main Content */}
            <main>
            <HeroSection />
            <AboutSection autoRotate={autoRotate} onToggleAutoRotate={() => setAutoRotate(value => !value)} />
            <PortfolioModel rotationRef={rotationRef} autoRotate={autoRotate} />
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
