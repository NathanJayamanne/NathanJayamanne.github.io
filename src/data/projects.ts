export type Project = {
    title: string;
    year: number;
    category: string;
    repo: string;
    description: string;
    tags: string[];
    type: 'service' | 'p2p' | 'bank' | 'chat' | 'eco';
    detail: string;
    metric: string;
    metricLabel: string;
};
export const projects: Project[] = [



    {
        title: 'AI-Powered IT Service Desk & Workflow Automation',
        year: 2027,
        category: 'AI & business automation',
        repo: 'ai-it-service-desk',
        description:
            'An AI-powered IT support platform integrating Azure OpenAI GPT-4.1-mini, knowledge-base retrieval, ticket escalation and employee access approval workflows.',
        tags: ['Python', 'FastAPI', 'Azure OpenAI', 'Microsoft Foundry', 'Azure DevOps', 'SharePoint', 'SQLite', 'REST API'],
        type: 'service',
        detail:
            'An independent project featuring three demonstration user roles, 12 knowledge-base articles, audit logging and human escalation. GPT-4.1-mini was deployed through Microsoft Foundry and verified in the application. Azure DevOps CI passed all 17 automated tests and 20 curated knowledge retrieval cases. Knowledge articles were imported into SharePoint-backed Microsoft Lists. Live Graph synchronisation, Entra ID and Power Platform integrations remain pending.',
        metric: '17/17',
        metricLabel: 'automated tests passed',
    },
    {
        title: 'Peer-to-Peer Distributed Computing',
        year: 2025,
        category: 'Distributed systems',
        repo: 'peer-to-peer-computing-system',
        description:
            'A desktop peer network that sends Python jobs over TCP, executes them remotely and returns results, supported by a registration API and monitoring dashboard.',
        tags: ['C#', '.NET 8', 'TCP', 'WPF', 'IronPython'],
        type: 'p2p',
        detail: 'Three cooperating applications: a WPF peer client, ASP.NET Core registration service and MVC dashboard. The coursework explores asynchronous TCP communication and remote script execution in an isolated environment.',
        metric: '3',
        metricLabel: 'connected applications',
    },
    {
        title: 'Banking Management System',
        year: 2025,
        category: 'Full-stack development',
        repo: 'banking-management-system',
        description:
            'A simulated banking system with a REST API, relational database, customer interface and administrative tools.',
        tags: ['C#', 'ASP.NET Core', 'MVC', 'EF Core', 'SQLite'],
        type: 'bank',
        detail: 'In a three-person team, I worked on user profile APIs, entity relationships, data validation, administrative interfaces and session workflows. The system uses synthetic demonstration records, not real banking data.',
        metric: '5',
        metricLabel: 'seeded demo users',
    },
    {
        title: 'Distributed Chat System',
        year: 2025,
        category: 'Distributed systems',
        repo: 'distributed-chat-system',
        description:
            'A desktop messaging system exploring WCF networking, room-based communication, polling and duplex callback design.',
        tags: ['C#', 'WPF', 'WCF', 'NET.TCP'],
        type: 'chat',
        detail: 'I developed client interfaces, polling and callback wiring, validation, and tested messaging workflows across two clients as documented in the coursework. The original duplex path has not been reverified end to end.',
        metric: '2',
        metricLabel: 'desktop client designs',
    },
    {
        title: 'EcoQuest',
        year: 2025,
        category: 'UX research & design',
        repo: 'ecoquest-ui-design',
        description:
            'A Figma prototype for sustainable everyday habits, with challenges, points, badges, progress tracking and social features.',
        tags: ['Figma', 'UI/UX', 'Prototyping', 'A/B testing'],
        type: 'eco',
        detail: 'As usability engineer in a five-person team, I contributed wireframes, heuristic analysis and test design. Ten participants evaluated nine tasks, completing 89 of 90 attempts successfully. This was a prototype study, not a launched app.',
        metric: '89/90',
        metricLabel: 'successful test tasks',
    },
];
