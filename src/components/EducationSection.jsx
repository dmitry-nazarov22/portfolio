export const EducationSection = () => (
    <section id="education" className="container mx-auto max-w-6xl py-16 md:py-24 grid md:grid-cols-[2fr_3fr] gap-8">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Education</h2>
        <div className="space-y-5">
            <div className="flex flex-wrap justify-between gap-2">
                <h3 className="text-xl font-semibold">Tampere University of Applied Sciences</h3>
                <span className="text-sm opacity-75">2024 — Present</span>
            </div>
            <p>Bachelor of Business Administration — Information Technology</p>
            <p className="text-sm opacity-80">Final-year IT student specializing in full-stack and mobile application development. Through coursework and personal projects I've built REST APIs, full-stack web applications, object-oriented Java software and collaborative team projects.</p>
            <dl className="text-sm space-y-2">
                <div><dt className="inline font-medium">Final Year: </dt><dd className="inline">Graduating in 2027</dd></div>
                <div><dt className="inline font-medium">Core Courses: </dt><dd className="inline">Full Stack, OOP, Databases &amp; Testing</dd></div>
                <div><dt className="inline font-medium">Current Focus: </dt><dd className="inline">Mobile &amp; Software Engineering</dd></div>
            </dl>
            <details className="group border-y border-border py-4">
                <summary className="cursor-pointer flex justify-between list-none [&::-webkit-details-marker]:hidden">Coursework <span aria-hidden="true" className="group-open:hidden">+</span><span aria-hidden="true" className="hidden group-open:inline">−</span></summary>
                <div className="grid sm:grid-cols-2 gap-6 pt-5 text-sm">
                    <div><h4 className="font-medium mb-3">Completed Coursework</h4><ul className="space-y-2 opacity-80">{["Object-Oriented Programming","Full-Stack Programming","Databases","Software Testing","UI / UX Design","Web Development","Data Analytics","Cross-Platform Mobile Development (React Native)"].map(course => <li key={course}>{course}</li>)}</ul></div>
                    <div><h4 className="font-medium mb-3">Current Studies</h4><ul className="space-y-2 opacity-80">{["Native Mobile Development (Kotlin / Swift)","Advanced Full-Stack Development","Modern Software Engineering"].map(course => <li key={course}>{course}</li>)}</ul></div>
                </div>
            </details>
        </div>
    </section>
);
