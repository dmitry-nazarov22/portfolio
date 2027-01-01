export const AboutSection = () => (
    <section id="about" className="container mx-auto max-w-6xl py-16 md:py-24 grid md:grid-cols-[2fr_3fr] gap-12 items-center">
        <div id="about-model-slot" className="aspect-[3/4] max-h-[480px]" aria-hidden="true" />
        <div className="space-y-5">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">About Me</h2>
            <h3 className="text-xl font-medium">Hi, I'm Dmitry Nazarov</h3>
            <p className="opacity-80">I'm a final-year IT student at Tampere University of Applied Sciences focused on full-stack and mobile development. I enjoy building backend services and cross-platform applications with React Native and TypeScript.</p>
            <p className="opacity-80">I worked on backend development and team coordination for FlowLens, a project for Ingenics AG, including dataset extraction, AI-assisted mapping, standardization and AWS deployment. I also built FrameScout, a cross-platform photoshoot planner with Expo, local storage and weather integration.</p>
            <p className="opacity-80">I'm looking for a Spring 2027 software development internship where I can contribute to a development team and grow as an engineer.</p>
            <div className="flex flex-wrap gap-6 text-sm">
                <a href="/portfolio/documents/CV-NAZAROV-DMITRY.pdf" target="_blank" rel="noopener noreferrer">Download CV ↗</a>
                <a href="#contact">Get In Touch ↘</a>
            </div>
            <dl className="text-sm opacity-75 border-t border-border pt-4 space-y-2">
                <div><dt className="inline font-medium">Based in: </dt><dd className="inline">Tampere, Finland.</dd></div>
                <div><dt className="inline font-medium">Development Focus: </dt><dd className="inline">Web applications, mobile development, and REST APIs</dd></div>
                <div><dt className="inline font-medium">Languages: </dt><dd className="inline">🇫🇮 Finnish | 🇬🇧 English | 🇷🇺 Russian</dd></div>
            </dl>
        </div>
    </section>
);
