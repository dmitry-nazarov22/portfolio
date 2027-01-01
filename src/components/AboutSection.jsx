export const AboutSection = () => (
    <section id="about" className="portfolio-section about-section">
        <div className="about-portrait">
            <div id="about-model-slot" className="about-model-slot" aria-hidden="true" />
            <p className="model-hint">Drag to rotate</p>
        </div>
        <div className="about-copy">
            <h2>About Me</h2>
            <h3>Hi, I'm Dmitry Nazarov</h3>
            <p>I'm a final-year IT student at Tampere University of Applied Sciences focused on full-stack and mobile development. I enjoy building backend services and cross-platform applications with React Native and TypeScript.</p>
            <p>I worked on backend development and team coordination for FlowLens, a project for Ingenics AG, including dataset extraction, AI-assisted mapping, standardization and AWS deployment. I also built FrameScout, a cross-platform photoshoot planner with Expo, local storage and weather integration.</p>
            <p>I'm looking for a Spring 2027 software development internship where I can contribute to a development team and grow as an engineer.</p>
            <div className="about-actions">
                <a className="cv-link" href={import.meta.env.BASE_URL + "documents/CV-NAZAROV-DMITRY.pdf"} target="_blank" rel="noopener noreferrer">Download CV</a>
                <a href="#contact">Get In Touch</a>
            </div>
            <dl className="personal-details">
                <div><dt>Based in</dt><dd>Tampere, Finland.</dd></div>
                <div><dt>Development Focus</dt><dd>Web applications, mobile development, and REST APIs</dd></div>
                <div><dt>Languages</dt><dd>Finnish | English | Russian</dd></div>
            </dl>
        </div>
    </section>
);
