import "./ProjectSection.css";

const featuredProjects = [
    {
        title: "FlowLens",
        label: "Client project",
        status: "Team project",
        description: "A platform for importing factory datasets, reviewing AI-assisted field mappings and visualizing material flows in a Sankey diagram.",
        contribution: "I worked as a backend developer, building parts of the extraction, schema recognition and standardization workflow. I also helped organize and coordinate team tasks and deployed FlowLens on AWS.",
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
        description: "A mobile planner for organizing photoshoots, saving reference photos and comparing hourly weather forecasts.",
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
        description: "A mobile app in development for preparing, scheduling and publishing content across social platforms.",
        image: "/portfolio/projects/relay.png",
        imageAlt: "Relay app interface for composing and sharing social media posts",
        imageLayout: "portrait",
        technologies: ["React Native", "TypeScript", "UI/UX Design"],
        features: [],
    },
    {
    title: "Echo",
    description:
        "A full-stack blogging platform with user authentication, posts and social interactions.",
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
        description: "A mobile warehouse game built in Godot as a team project.",
        contribution: "I worked in a two-person programming team, focusing on driving mechanics, headlights and sound design.",
        image: "/portfolio/projects/lift-project.png",
        tags: ["C#", "Team", "Android", "Godot"],
        githubUrl: "https://github.com/TeamGGames/L-I-F-T",
        webUrl: "https://webpages.tuni.fi/24tiko2g/"
    },

    {
        id: 2,
        title: "Java Contact Manager",
        description: "A Java contact management application with JavaFX and command-line interfaces, custom data structures and a layered architecture.",
        image: "/portfolio/projects/contact-project.png",
        tags: ["Java", "JavaFX", "OOP", "CRUD"],
        githubUrl: "https://github.com/dmitry-nazarov22/oo-project",
    },

    {
        id: 3,
        title: "TUNNEL",
        description: "A branching command-line text adventure built in Python, with story content stored in JSON.",
        image: "/portfolio/projects/tunnel-project.png",
        tags: ["Python", "CLI", "JSON"],
        githubUrl: "https://github.com/dmitry-nazarov22/tunnel-text-adventure-py",
    },

    {
        id: 4,
        title: "Weather App",
        description: "A responsive React weather application displaying live data from the OpenWeather API.",
        image: "/portfolio/projects/weather-project.png",
        tags: ["React", "JavaScript", "API"],
        githubUrl: "https://github.com/dmitry-nazarov22/react-weather-app",
        demoUrl: "https://dmitry-nazarov22.github.io/react-weather-app/"

    },
]

const ProjectLinks = ({ project }) => (
    <div className="flex flex-wrap gap-5 text-sm">
        {(project.sourceUrl || project.githubUrl) && <a href={project.sourceUrl || project.githubUrl} target="_blank" rel="noopener noreferrer">{project.sourceLabel || "GitHub"}</a>}
        {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Demo</a>}
        {project.webUrl && <a href={project.webUrl} target="_blank" rel="noopener noreferrer">Website</a>}
    </div>
);

export const ProjectSection = () => (
    <section id="projects" className="portfolio-section py-16 md:py-24">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-10">Selected work</h2>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
            {featuredProjects.map(project => (
                <article key={project.title} className="space-y-3">
                    <div className={`featured-media featured-media--${project.imageLayout || "landscape"}`}>
                        <div className="featured-media-content">
                            <img src={project.image} alt={project.imageAlt || project.title} loading="lazy" />
                            {project.imageLayout === "phones" && <img src="/portfolio/projects/framescout-form.jpg" alt="FrameScout photoshoot form and hourly forecast" loading="lazy" />}
                        </div>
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
            <a href="https://github.com/dmitry-nazarov22" target="_blank" rel="noopener noreferrer" className="inline-block mt-6 text-sm">Check My Github</a>
        </div>
    </section>
);
