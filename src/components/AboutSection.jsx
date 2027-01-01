export const AboutSection = ({ autoRotate, onToggleAutoRotate }) => (
    <section id="about" className="portfolio-section about-section">
        <div className="about-portrait">
            <div id="about-model-slot" className="about-model-slot" aria-hidden="true" />
            <div className="model-hint">
                <span>Drag to rotate</span>
                <button type="button" onClick={onToggleAutoRotate}>
                    {autoRotate ? "Pause rotation" : "Resume rotation"}
                </button>
            </div>
        </div>
        <div className="about-copy">
            <h2>About Me</h2>
            <h3>Hi, I'm Dmitry Nazarov</h3>
            <p>I'm a final-year IT student at Tampere University of Applied Sciences. I build mobile apps with React Native and TypeScript, as well as web applications and backend services.</p>
            <p>My mobile projects include FrameScout, a photoshoot planner, and Relay, a social content app in development. I also built Echo, a full-stack blogging platform with authentication and social features.</p>
            <p>For FlowLens, a factory data analysis platform for Ingenics AG, I worked on the backend and helped organize and coordinate team tasks.</p>
            <p>I'm looking for a software development internship starting in Spring 2027.</p>
            <div className="about-actions">
                <a className="cv-link" href={import.meta.env.BASE_URL + "documents/CV-NAZAROV-DMITRY.pdf"} target="_blank" rel="noopener noreferrer">Download CV</a>
                <a href="#contact">Get In Touch</a>
            </div>
            <dl className="personal-details">
                <div><dt>Based in</dt><dd>Tampere, Finland.</dd></div>
                <div><dt>Development Focus</dt><dd>Mobile development, web applications and REST APIs</dd></div>
                <div><dt>Languages</dt><dd>Finnish | English | Russian</dd></div>
            </dl>
        </div>
    </section>
);
