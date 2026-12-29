import type { IndustryCaseStudy as CaseStudyData } from '../data/industryCaseStudies';

interface IndustryCaseStudyProps {
    study: CaseStudyData;
}

export default function IndustryCaseStudy({ study }: IndustryCaseStudyProps) {
    return (
        <details className="industry-case-study" id={study.id}>
            <summary>
                Read case study
                <span className="case-study-toggle" aria-hidden="true" />
            </summary>

            <div className="case-study-content">
                <h3>{study.title}</h3>
                <p>{study.goal}</p>

                <div className="case-workflow">
                    <h4>Project workflow</h4>
                    <ol className="case-workflow-steps">
                        {study.workflow.map((step) => (
                            <li key={step}>{step}</li>
                        ))}
                    </ol>
                    <p>{study.workflowCaption}</p>
                </div>

                {study.sections.map((section) => (
                    <section className="case-study-section" key={section.heading}>
                        <h4>{section.heading}</h4>
                        <ul>
                            {section.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </section>
                ))}

                <section className="case-study-outcome">
                    <h4>Outcome and scope</h4>
                    <p>{study.outcome}</p>
                </section>

                <p className="case-study-note">
                    High-level case study based on my placement presentation. Proprietary code,
                    internal documents and raw data are not included.
                </p>
            </div>
        </details>
    );
}
