import {
    FaJava,
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaDocker,
    FaGitAlt,
    FaGithub,
    FaNodeJs,
    FaPython,
    FaAws,
} from "react-icons/fa";

import {
    SiJavascript,
    SiTypescript,
    SiDotnet,
    SiSpringboot,
    SiExpress,
    SiMui,
    SiPostgresql,
    SiMysql,
    SiJunit5,
    SiJest,
    SiPassport,
    SiKotlin,
    SiSwift,
    SiExpo,
    SiGitlab,
} from "react-icons/si";

import { Monitor, Server, Smartphone, Database, Wrench, Lock } from "lucide-react";


const techCategories = [
  {
    title: "Backend",
    icon: Server,
    technologies: [
      { name: "Java", icon: FaJava },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express", icon: SiExpress },
      { name: "Python", icon: FaPython },
      { name: "C#", icon: SiDotnet },
      { name: ".NET", icon: SiDotnet },
    ],
  },

  {
    title: "Frontend",
    icon: Monitor,
    technologies: [
      { name: "React", icon: FaReact },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Material UI", icon: SiMui },
      { name: "JavaFX", icon: FaJava },
    ],
  },

  {
    title: "Mobile Development",
    icon: Smartphone,
    technologies: [
      { name: "React Native", icon: FaReact },
      { name: "Expo Router", icon: SiExpo },
      { name: "AsyncStorage", icon: Database },
      { name: "Kotlin", icon: SiKotlin },
      { name: "Swift", icon: SiSwift },
    ],
  },

  {
    title: "Databases & Security",
    icon: Database,
    technologies: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "Passport.js", icon: SiPassport },
      { name: "bcrypt", icon: Lock },
    ],
  },

  {
    title: "Tools & Testing",
    icon: Wrench,
    technologies: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "GitLab", icon: SiGitlab },
      { name: "Docker", icon: FaDocker },
      { name: "AWS", icon: FaAws },
      { name: "JUnit", icon: SiJunit5 },
      { name: "Jest", icon: SiJest },
      { name: "Supertest", icon: Wrench },
    ],
  },
];

export const SkillsSection = () => (
    <section id="skills" className="py-16 md:py-24 px-6">
        <div className="container mx-auto max-w-6xl grid md:grid-cols-[2fr_3fr] gap-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Tech Stack</h2>
            <dl>
                {techCategories.map(category => (
                    <div key={category.title} className="grid grid-cols-[2fr_3fr] gap-4 py-4 border-b border-border text-sm">
                        <dt className="font-medium">{category.title}</dt>
                        <dd className="opacity-75">{category.technologies.map(tech => tech.name).join(", ")}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);
