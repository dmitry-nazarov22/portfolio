export const HeroSection = () => (
    <section id="hero" className="container mx-auto max-w-6xl min-h-[72svh] grid md:grid-cols-[3fr_2fr] items-center gap-8 py-24">
        <div>
            <h1 className="text-[clamp(2.6rem,6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.065em]">Dmitry Nazarov</h1>
            <p className="mt-4 text-lg opacity-75">Full-stack developer</p>
            <nav aria-label="Main navigation" className="flex flex-wrap gap-6 mt-10 text-sm">
                <a href="#projects">Projects</a>
                <a href="#about">About</a>
                <a href="#contact">Contact ↘</a>
            </nav>
        </div>
        <div id="hero-model-slot" className="aspect-square" aria-hidden="true" />
    </section>
);
