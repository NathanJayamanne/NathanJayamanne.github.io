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
                    <article className="experience-row">
                        <div className="experience-date">
                            Nov 2025 – Feb 2026<span>Perth, WA</span>
                        </div>
                        <div>
                            <h3>Software Research Assistant</h3>
                            <p className="employer">Curtin Institute of Radio Astronomy</p>
                            <p>
                                Worked on GPU acceleration for radio astronomy imaging using C++ and
                                ROCm HIP on Pawsey's Setonix supercomputer, including visibility
                                gridding, FFT processing and statistical anomaly detection.
                            </p>
                            <TagList tags={['C++', 'ROCm HIP', 'Python', 'HPC']} />
                        </div>
                    </article>
                    <article className="experience-row">
                        <div className="experience-date">
                            Apr 2025 – Nov 2025<span>Perth, WA</span>
                        </div>
                        <div>
                            <h3>Software Programmer</h3>
                            <p className="employer">R and R Consulting</p>
                            <p>
                                Worked on an AI-powered customer support platform covering chatbot
                                responses, ticket escalation, knowledge base management and an admin
                                analytics dashboard.
                            </p>
                            <TagList
                                tags={['Full-stack development', 'AI applications', 'REST APIs']}
                            />
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
