# AI-powered customer support platform

**Role:** Software Programmer  
**Organisation:** R and R Consulting  
**Period:** April – November 2025  
**Location:** Perth, WA

## Project objective

The project aimed to reduce repetitive customer support work by enabling customers to ask questions in a chat interface and receive knowledge-based answers. When an enquiry could not be resolved, the system could create a support ticket with a ticket ID, allowing staff to follow up.

## My responsibilities

- I contributed to requirements, minimum viable product (MVP) definition and breaking the project into smaller implementation tasks.
- I implemented retrieval-augmented generation (RAG) functionality to retrieve relevant knowledge from the knowledge base for AI-assisted replies.
- I worked on escalation rules and the connection between the chat assistant and support-ticket workflow.
- I contributed to administrative workflows for reviewing conversations, managing tickets, maintaining the knowledge base and displaying evaluation metrics.
- I worked incrementally from task briefs, tested changes and edge cases, documented updates and participated in team check-ins.

## Conceptual workflow

```mermaid
flowchart LR
    A[Customer enquiry] --> B[Retrieve relevant knowledge]
    B --> C[AI-assisted response]
    C --> D{Issue resolved?}
    D -->|Yes| E[Customer receives answer]
    D -->|No| F[Create support ticket]
    F --> G[Staff review and follow-up]
    H[Admin dashboard] --> G
    H --> I[Knowledge base management]
```

This diagram illustrates the general workflow, not the company's internal architecture or implementation.

## Engineering challenge

During the placement, a change that appeared correct in isolation caused a problem at a component boundary. I investigated the mismatch between components, verified assumptions and tested the change. It taught me to clarify the expected behaviour before implementing a feature, validate inputs, test small changes early and document how to verify them.

## Outcome

The project demonstrated three core support functions: knowledge-based answers, escalation of unresolved enquiries through tickets, and administrative oversight. Evaluation focused on measures such as resolution rate, ticket volume and customer satisfaction. Faster responses and reduced manual workload were intended benefits; the presentation does not establish verified production performance, deployment scale or time savings.

## Skills developed

RAG, AI application integration, full-stack workflows, requirements analysis, version control, incremental development, integration testing, task tracking and technical communication.

## Scope

This is a high-level placement case study. No proprietary source code, internal screenshots, API credentials, customer conversations, company documents or raw data are included.
