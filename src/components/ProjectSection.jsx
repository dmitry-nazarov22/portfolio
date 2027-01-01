const featuredProjects = [
    {
        title: "FlowLens",
        label: "Client project",
        status: "Team project",
        description: "A material-flow analysis platform developed with a team for Ingenics AG. FlowLens imports factory datasets, helps users review AI-assisted field mappings, and visualizes transitions between production areas in an interactive Sankey diagram.",
        contribution: "I worked on backend development and team coordination, including data extraction, schema recognition, mapping review and standardization. I also deployed FlowLens on AWS.",
        image: "/portfolio/projects/flowlens-sankey.jpg",
        imageAlt: "FlowLens Sankey interface showing transitions between synthetic factory areas",
        imageCaption: "FlowLens Sankey view with synthetic factory data",
        technologies: ["React", "Node.js", "Express", "Docker", "AWS", "AI integration"],
        features: ["Dataset import", "Mapping review", "Data standardization", "Sankey visualization"],
        sourceUrl: "https://gitlab.lrz.de/blueprint/blueprint",
        sourceLabel: "GitLab",
        demoUrl: "http://16.16.194.88/",
    },
    {
        title: "FrameScout",
        label: "Mobile project",
        status: "v1.0.0",
        description: "A cross-platform photoshoot planner for photographers. Users can organize shoots and reference photos, compare hourly forecasts, and plan a shoot time using Open-Meteo data.",
        image: "/portfolio/projects/framescout-home.jpg",
        imageAlt: "FrameScout home screen",
        imageLayout: "phones",
        technologies: ["React Native", "TypeScript", "Expo Router", "AsyncStorage", "Open-Meteo"],
        features: ["Shoot management", "Hourly forecasts", "Camera and photos", "Offline cache"],
        githubUrl: "https://github.com/dmitry-nazarov22/framescout",
    },
    {
        title: "Relay",
        status: "In development",
        description: "A cross-platform mobile app designed to create, schedule, and publish content across social platforms from one place. Inspired by my wife's content workflow, I'm building Relay with React Native and TypeScript, including the UI/UX and social platform integrations.",
        image: "/portfolio/projects/relay.png",
        imageAlt: "Relay app interface for composing and sharing social media posts",
        imageLayout: "mobile",
        technologies: ["React Native", "TypeScript", "UI/UX Design"],
        features: [],
    },
    {
    title: "Echo text-based blog app",
    description:
        "A full-stack social platform where users can register, log in, publish posts and interact with other users.",
    image: "/portfolio/projects/echo.png",
    technologies: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Passport.js",
        "BCrypt",
        "React"
    ],
    features: [
        "User Authentication",
        "REST API",
        "CRUD Operations",
        "Responsive Design",
        "PostgreSQL Database",
    ],
    githubUrl: "https://github.com/dmitry-nazarov22/echo-fullstack-blog",
    demoUrl: "https://echo-fullstack-blog-app.onrender.com",
}];

const projects = [
    {
        id: 1,
        title: "LIFT - mobile game",
        description: "A team-developed mobile game built in Godot where players operate a moffet in an automated warehouse before the battery runs out.",
        contribution: "Co-developed the game as part of a two-person programming team, primarily through pair programming. Took primary responsibility for driving mechanics, headlights, and sound design.",
        image: "/portfolio/projects/lift-project.png",
        tags: ["C#", "Team", "Android", "Godot"],
        githubUrl: "https://github.com/TeamGGames/L-I-F-T",
        webUrl: "https://webpages.tuni.fi/24tiko2g/"
    },

    {
        id: 2,
        title: "Java Contact Manager",
        description: "A Java application for creating, viewing, updating, and deleting contacts through either a command-line interface or a JavaFX desktop interface. The project combines custom data structures with a layered architecture, putting object-oriented programming concepts into practice in a complete contact-management workflow.",
        image: "/portfolio/projects/contact-project.png",
        tags: ["Java", "JavaFX", "OOP", "CRUD"],
        githubUrl: "https://github.com/dmitry-nazarov22/oo-project",
    },

    {
        id: 3,
        title: "TUNNEL",
        description: "A command-line text adventure built in Python, where players explore a story through choices and branching paths. Story content is stored in JSON, keeping the narrative separate from the game logic and making it easier to extend the adventure with new scenes and decisions.",
        image: "/portfolio/projects/tunnel-project.png",
        tags: ["Python", "CLI", "JSON"],
        githubUrl: "https://github.com/dmitry-nazarov22/tunnel-text-adventure-py",
    },

    {
        id: 4,
        title: "Weather App",
        description: "A responsive weather application built with React and JavaScript, using the OpenWeather API to bring external weather data into the interface. The project focuses on presenting that information in a readable layout that adapts to desktop and mobile screens, connecting API-driven functionality with responsive frontend development.",
        image: "/portfolio/projects/weather-project.png",
        tags: ["React", "JavaScript", "API"],
        githubUrl: "https://github.com/dmitry-nazarov22/react-weather-app",
        demoUrl: "https://dmitry-nazarov22.github.io/react-weather-app/"

    },
]

const ProjectLinks = ({ project }) => (
    <div className="flex flex-wrap gap-5 text-sm">
        {(project.sourceUrl || project.githubUrl) && <a href={project.sourceUrl || project.githubUrl} target="_blank" rel="noopener noreferrer">{project.sourceLabel || "GitHub"} ↗</a>}
        {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Demo ↗</a>}
        {project.webUrl && <a href={project.webUrl} target="_blank" rel="noopener noreferrer">Website ↗</a>}
    </div>
);

export const ProjectSection = () => (
    <section id="projects" className="container mx-auto max-w-6xl py-16 md:py-24">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-10">Selected work</h2>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
            {featuredProjects.map(project => (
                <article key={project.title} className="space-y-3">
                    <div className="aspect-[3/2] bg-card flex items-center justify-center gap-4 p-5 overflow-hidden">
                        <img src={project.image} alt={project.imageAlt || project.title} loading="lazy" className={project.imageLayout === "phones" ? "max-w-[44%] max-h-full object-contain" : "max-w-full max-h-full object-contain"} />
                        {project.imageLayout === "phones" && <img src="/portfolio/projects/framescout-form.jpg" alt="FrameScout photoshoot form and hourly forecast" loading="lazy" className="max-w-[44%] max-h-full object-contain" />}
                    </div>
                    <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
                    {(project.label || project.status) && <p className="text-xs opacity-70">{[project.label, project.status].filter(Boolean).join(" · ")}</p>}
                    <p className="text-sm opacity-85 leading-relaxed">{project.description}</p>
                    {project.contribution && <p className="text-sm opacity-85 leading-relaxed">{project.contribution}</p>}
                    <p className="text-xs opacity-75">{project.technologies.join(" · ")}</p>
                    {project.features.length > 0 && <details className="text-sm"><summary className="cursor-pointer">Features</summary><ul className="list-disc pl-5 mt-2">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></details>}
                    <ProjectLinks project={project} />
                </article>
            ))}
        </div>
        <div className="mt-20">
            <h3 className="text-2xl font-semibold tracking-tight mb-5">More projects</h3>
            {projects.map(project => (
                <details key={project.id} className="group border-b border-border">
                    <summary className="flex items-center justify-between cursor-pointer py-5 list-none [&::-webkit-details-marker]:hidden">
                        {project.title}<span aria-hidden="true" className="group-open:hidden">+</span><span aria-hidden="true" className="hidden group-open:inline">−</span>
                    </summary>
                    <div className="grid md:grid-cols-2 gap-6 pb-6">
                        <img src={project.image} alt={project.title} loading="lazy" className="w-full max-h-64 object-contain bg-card p-4" />
                        <div className="space-y-3 text-sm">
                            <p>{project.description}</p>
                            {project.contribution && <p>{project.contribution}</p>}
                            <p className="opacity-75">{project.tags.join(" · ")}</p>
                            <ProjectLinks project={project} />
                        </div>
                    </div>
                </details>
            ))}
            <a href="https://github.com/dmitry-nazarov22" target="_blank" rel="noopener noreferrer" className="inline-block mt-6 text-sm">Check My Github ↗</a>
        </div>
    </section>
);
