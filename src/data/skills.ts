interface SkillGroup {
    name: string;
    list: string;
}

export const skills: SkillGroup[] = [
    {
        name: 'Languages',
        list: 'Java, C, C++, Python, JavaScript, TypeScript, C#, SQL',
    },
    {
        name: 'Web & backend',
        list: 'React, Node.js, Express.js, ASP.NET Core, FastAPI, REST APIs, WPF, Vite, Tailwind CSS',
    },
    {
        name: 'Data & systems',
        list: 'SQLite, PostgreSQL, MongoDB, Linux, TCP, ROCm HIP',
    },
    {
        name: 'Artificial intelligence',
        list: 'RAG, Knowledge Retrieval, Azure OpenAI, GPT-4.1-mini, Microsoft Foundry',
    },
    {
        name: 'Cloud & DevOps',
        list: 'Microsoft Azure, Azure DevOps, Azure Pipelines, Azure Boards, GitHub Actions, CI, Git, GitHub',
    },
    {
        name: 'Enterprise tools & testing',
        list: 'SharePoint, Microsoft Lists, Automated Testing, API Testing, Figma',
    },
];
