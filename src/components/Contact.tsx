import Arrow from './Arrow';
import { github, linkedin } from '../data/links';

export default function Contact() {
    return (
        <section className="contact-section" id="contact">
            <div className="container contact-inner">
                <div>
                    <p className="eyebrow">Get in touch</p>
                    <h2>
                        Let's connect<span>.</span>
                    </h2>
                    <p>I'm open to graduate and junior software engineering opportunities.</p>
                </div>
                <div className="contact-links">
                    <a className="primary-btn" href={linkedin} target="_blank" rel="noreferrer">
                        Connect on LinkedIn <Arrow />
                    </a>
                    <a className="secondary-btn" href={github} target="_blank" rel="noreferrer">
                        View GitHub <Arrow />
                    </a>
                </div>
            </div>
        </section>
    );
}
