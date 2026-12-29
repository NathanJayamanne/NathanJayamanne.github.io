import Arrow from './Arrow';
import { linkedin } from '../data/links';

export default function Hero() {
    return (
        <>
            <section className="hero container">
                <div className="hero-copy">
                    <div className="eyebrow">
                        <span className="status-dot" /> Perth, Western Australia
                    </div>
                    <h1>
                        Nathan
                        <br />
                        Jayamanne<span>.</span>
                    </h1>
                    <p className="profession">Software Engineering Graduate</p>
                    <p className="hero-desc">
                        I build software across web applications, distributed systems and
                        high-performance computing. I'm interested in using AI and engineering to
                        solve practical problems.
                    </p>
                    <div className="hero-actions">
                        <a href="#projects" className="primary-btn">
                            Explore my work <span aria-hidden="true">↓</span>
                        </a>
                        <a
                            className="secondary-btn"
                            href={linkedin}
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn <Arrow />
                        </a>
                    </div>
                </div>
                <div className="portrait-wrap">
                    <div className="portrait-frame">
                        <img
                            className="portrait"
                            src="/images/nathan.jpg"
                            alt="Nathan Jayamanne"
                            width="800"
                            height="800"
                        />
                    </div>
                    <div className="portrait-caption">
                        <span className="caption-indicator" />
                        <div>
                            <strong>Curtin University</strong>
                            <small>Bachelor of Computing · Software Engineering</small>
                        </div>
                        <span className="grad-year">2026</span>
                    </div>
                </div>
            </section>
            <div className="focus-strip">
                <div className="container focus-inner">
                    <span>Full-stack engineering</span>
                    <span>Distributed systems</span>
                    <span>AI applications</span>
                    <span>High-performance computing</span>
                </div>
            </div>
        </>
    );
}
