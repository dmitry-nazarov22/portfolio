export const HeroSection = () => (
    <section id="hero" className="portfolio-section hero-section">
        <div className="hero-copy">
            <h1>Dmitry Nazarov</h1>
            <p className="hero-subtitle">Full-stack developer</p>
            <nav aria-label="Portfolio navigation" className="hero-links">
                <a href="#projects">Projects</a>
                <a href="#about">About Me</a>
                <a href="#contact">Contact</a>
            </nav>
        </div>
        <div id="hero-model-slot" className="hero-model-slot" aria-hidden="true" />
    </section>
);
