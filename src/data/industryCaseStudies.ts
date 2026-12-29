export interface CaseStudySection {
    heading: string;
    points: string[];
}

export interface IndustryCaseStudy {
    id: string;
    role: string;
    employer: string;
    dates: string;
    location: string;
    summary: string;
    tags: string[];
    title: string;
    goal: string;
    sections: CaseStudySection[];
    workflow: string[];
    workflowCaption: string;
    outcome: string;
}

export const industryCaseStudies: IndustryCaseStudy[] = [
    {
        id: 'radio-astronomy',
        role: 'Software Research Assistant',
        employer: 'Curtin Institute of Radio Astronomy',
        dates: 'Nov 2025 – Feb 2026',
        location: 'Perth, WA',
        summary:
            'Worked on GPU acceleration and data-quality improvements for radio astronomy imaging on the Pawsey Setonix supercomputer.',
        tags: ['C++', 'ROCm HIP', 'Python', 'OpenMP', 'HPC'],
        title: 'GPU-accelerated radio astronomy imaging',
        goal:
            'The research team was developing an efficient GPU-based software pipeline for processing complex radio telescope data. My work focused on imaging, gridding and handling unreliable measurement data.',
        workflow: [
            'Telescope measurements',
            'Data quality filtering',
            'UV gridding',
            'Image formation',
        ],
        workflowCaption:
            'Conceptual imaging workflow; individual processing stages are shown at a high level.',
        sections: [
            {
                heading: 'My contribution',
                points: [
                    'Worked on converting antenna-pair indexing to baseline-based indexing, reducing the need to represent redundant antenna-pair combinations.',
                    'Added baseline and channel anomaly detection to the gridding workflow, using the fraction of outlying samples to identify data that should be excluded.',
                    'Worked on GPU gridding integration, including passing channel-flag information to the GPU and handling cases where flag data was not yet available.',
                    'Contributed to support for circular polarisation through Stokes V alongside Stokes I intensity imaging, and reviewed images generated on CPU and GPU.',
                ],
            },
            {
                heading: 'Engineering challenge',
                points: [
                    'An early anomaly-filtering approach flagged every channel and produced a blank image. I investigated how previously flagged baselines and auto-correlations affected channel analysis, then refined the filtering approach.',
                    'I compared good and bad baselines over a one-second observation window and adjusted thresholds while evaluating the imaging results.',
                    'I worked through GPU integration issues and used incremental changes and testing to keep the existing imaging pipeline working.',
                ],
            },
            {
                heading: 'What I learned',
                points: [
                    'Working with complex-valued scientific data, baseline indexing, memory layouts, gridding and polarisation.',
                    'Using Git branches and conflict resolution, C++ and OpenMP, and compiling and testing changes in a supercomputing environment.',
                    'The importance of comparing output images and checking data quality rather than assuming that removing more data always improves the result.',
                ],
            },
        ],
        outcome:
            'The work contributed to data-quality handling and CPU/GPU imaging development in an existing research pipeline. The placement presentation includes CPU and GPU Stokes I/V images. No measured runtime speedup, image-equivalence benchmark or quantitative scientific improvement is claimed here.',
    },
    {
        id: 'ai-customer-support',
        role: 'Software Programmer',
        employer: 'R and R Consulting',
        dates: 'Apr 2025 – Nov 2025',
        location: 'Perth, WA',
        summary:
            'Worked on an AI-powered customer support web application covering knowledge-base answers, issue escalation and administrative support workflows.',
        tags: ['Full-stack development', 'Retrieval-augmented generation', 'AI', 'REST APIs'],
        title: 'AI-powered customer support platform',
        goal:
            'The project aimed to reduce repetitive customer support work by helping customers get answers through a chat interface, while giving staff a way to handle unresolved enquiries.',
        workflow: [
            'Customer enquiry',
            'Knowledge retrieval',
            'AI-assisted answer',
            'Ticket if unresolved',
        ],
        workflowCaption:
            'Conceptual support workflow. A ticket is created when the enquiry cannot be resolved by the chat assistant.',
        sections: [
            {
                heading: 'My contribution',
                points: [
                    'Contributed to requirements, minimum viable product definition and breaking the project into smaller implementation tasks.',
                    'Implemented retrieval-augmented generation (RAG) functionality to retrieve relevant knowledge-base content for AI-assisted replies.',
                    'Worked on escalation rules so that an unresolved enquiry could be converted into a support ticket with a ticket ID.',
                    'Contributed to an administrative workflow for reviewing conversations, managing tickets, maintaining knowledge-base entries and viewing evaluation metrics.',
                ],
            },
            {
                heading: 'Engineering challenge',
                points: [
                    'A change that appeared correct on its own caused a problem at a component boundary. I investigated the integration mismatch, checked assumptions across the components and tested the change.',
                    'I learned to validate inputs, test edge cases early and document what changed, why it changed and how colleagues could verify it.',
                    'I used task briefs and team check-ins to clarify requirements rather than making assumptions about expected behaviour.',
                ],
            },
            {
                heading: 'What I learned',
                points: [
                    'Connecting an AI retrieval workflow to a full-stack application and handing off unresolved requests to a human support workflow.',
                    'Working in an incremental development process with version control, task tracking, feedback and testing.',
                    'Defining useful evaluation metrics, including resolution rate, ticket volume and customer satisfaction, without confusing intended benefits with measured outcomes.',
                ],
            },
        ],
        outcome:
            'The project demonstrated three core support functions: knowledge-based answers, ticket escalation and administrative oversight. The platform was designed to improve response speed and self-service resolution. The presentation does not provide verified production usage, time savings or workload-reduction figures.',
    },
];
