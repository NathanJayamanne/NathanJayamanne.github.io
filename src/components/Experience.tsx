import { industryCaseStudies } from '../data/industryCaseStudies';
import IndustryCaseStudy from './IndustryCaseStudy';
import TagList from './TagList';

export default function Experience() {
    return (
        <section className="section experience-section" id="experience">
            <div className="container">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Career</p>
                        <h2>
                            Industry experience<span>.</span>
                        </h2>
                    </div>
                    <p>
                        Practical software engineering experience in research computing and
                        AI-powered customer support.
                    </p>
                </div>

                <div className="experience-list">
                    {industryCaseStudies.map((study) => (
                        <article className="experience-row" key={study.id}>
                            <div className="experience-date">
                                {study.dates}
                                <span>{study.location}</span>
                            </div>
                            <div>
                                <h3>{study.role}</h3>
                                <p className="employer">{study.employer}</p>
                                <p>{study.summary}</p>
                                <TagList tags={study.tags} />
                                <IndustryCaseStudy study={study} />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
