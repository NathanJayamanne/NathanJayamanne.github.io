import type { Project } from '../data/projects';

// The diagrams describe the architecture of coursework and independent portfolio projects.
export default function ProjectDiagram({ type }: { type: Project['type'] }) {



    if (type === 'service')
        return (
            <div className="project-art bank-art">
                <div className="diagram-label">
                    SERVICE DESK ARCHITECTURE
                </div>
                <div className="bank-flow">
                    <div className="system-box">
                        <span className="diagram-icon">▤</span>
                        Employee Portal
                        <small>Support requests</small>
                    </div>
                    <b>→</b>
                    <div className="system-box">
                        <span className="diagram-icon">⌘</span>
                        FastAPI
                        <small>Retrieval & Azure AI</small>
                    </div>
                    <b>→</b>
                    <div className="system-box">
                        <span className="diagram-icon">▱</span>
                        SQLite
                        <small>Tickets & approvals</small>
                    </div>
                </div>
                <div className="diagram-foot">
                    GPT-4.1-mini · Azure DevOps · Lists CSV import
                </div>
            </div>
        );
    if (type === 'eco')
        return (
            <div
                className="project-art eco-art"
                aria-label="Original EcoQuest Figma prototype screens"
            >
                <img src="/images/badges.png" alt="EcoQuest badges prototype" loading="lazy" />
                <img
                    src="/images/dashboard.png"
                    alt="EcoQuest dashboard prototype"
                    loading="lazy"
                />
                <img src="/images/progress.png" alt="EcoQuest progress prototype" loading="lazy" />
            </div>
        );
    if (type === 'p2p')
        return (
            <div className="project-art network-art">
                <div className="diagram-label">SYSTEM ARCHITECTURE</div>
                <div className="system-box service">
                    <span className="mini-dot" />
                    Registration API
                </div>
                <div className="branch-line" />
                <div className="peer-row">
                    <div className="system-box peer">
                        Peer A<small>WPF client</small>
                    </div>
                    <div className="connector">
                        <span>TCP</span>
                        <b>⇄</b>
                    </div>
                    <div className="system-box peer">
                        Peer B<small>WPF client</small>
                    </div>
                </div>
                <div className="diagram-foot">JSON jobs · Python execution</div>
            </div>
        );
    if (type === 'bank')
        return (
            <div className="project-art bank-art">
                <div className="diagram-label">APPLICATION ARCHITECTURE</div>
                <div className="bank-flow">
                    <div className="system-box">
                        <span className="diagram-icon">▤</span> Web MVC<small>Interface</small>
                    </div>
                    <b>→</b>
                    <div className="system-box">
                        <span className="diagram-icon">⌘</span> REST API
                        <small>Business logic</small>
                    </div>
                    <b>→</b>
                    <div className="system-box">
                        <span className="diagram-icon">▱</span> SQLite<small>Data layer</small>
                    </div>
                </div>
                <div className="diagram-foot">ASP.NET Core · Entity Framework</div>
            </div>
        );
    return (
        <div className="project-art chat-art">
            <div className="diagram-label">COMMUNICATION PATTERNS</div>
            <div className="chat-flow">
                <div className="system-box">
                    Polling client<small>Periodic requests</small>
                </div>
                <div className="chat-connect">
                    <span>⇄</span>
                    <span>⇄</span>
                </div>
                <div className="system-box service">
                    WCF service<small>Rooms & messages</small>
                </div>
                <div className="chat-connect">
                    <span>⇄</span>
                    <span>⇄</span>
                </div>
                <div className="system-box">
                    Duplex client<small>Callback design</small>
                </div>
            </div>
            <div className="diagram-foot">WPF · net.tcp</div>
        </div>
    );
}
