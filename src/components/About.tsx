import { skills } from '../data/skills';

export default function About() {
    return (
        <section className="section container about-section" id="about">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">Background</p>
                    <h2>
                        About me<span>.</span>
                    </h2>
                </div>
            </div>
            <div className="about-grid">
                <div>
                    <p className="about-intro">
                        I'm a software engineering graduate from Curtin University, based in Perth.
                    </p>
                    <p>
                        My university and industry experience has given me the opportunity to work
                        across desktop and web applications, distributed systems, AI, cloud services and GPU
                        computing. I enjoy understanding how software works underneath the
                        interface, as well as how people actually use it. My recent independent work
                        includes Azure OpenAI integration, IT service desk automation,
                        SharePoint knowledge management and Azure DevOps pipelines.
                    </p>
                    <p>
                        I'm interested in graduate and junior opportunities in software engineering, AI and business automation
                        where I can continue learning and contribute to practical projects.
                    </p>
                    <div className="education">
                        <h3>Education</h3>
                        <strong>Bachelor of Computing</strong>
                        <span>Software Engineering major · Curtin University</span>
                        <span>2023 – 2026</span>
                    </div>
                </div>
                <div className="skills">
                    <h3>Technical skills</h3>
                    {skills.map(({ name, list }) => (
                        <div className="skill-row" key={name}>
                            <h4>{name}</h4>
                            <p>{list}</p>
                        </div>
                    ))}
                    <div className="credentials">
                        <h3>Certifications & training</h3>
                        <ul>
                            <li>Microsoft Azure AI Fundamentals</li>
                            <li>Google AI Essentials</li>
                            <li>AWS Cloud Foundations</li>
                            <li>GitHub Foundations</li>
                            <li>Full-Stack Web Development Bootcamp (Udemy)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
