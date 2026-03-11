/**
 * Microsoft Agent Technology Landscape - Data
 * Data#3 - March 2026
 *
 * This file contains all technology entries, layer definitions,
 * and cross-cutting bar groupings. Edit this file to add, remove,
 * or rearrange technologies without touching the layout or rendering.
 *
 * Relevance keys:
 *   ab  = M365 Copilot agents
 *   cs  = Copilot Studio agents
 *   fa  = Foundry agents
 */

const FILTER_OPTIONS = [
    { key: "ab",  label: "M365 Copilot" },
    { key: "cs",  label: "Copilot Studio" },
    { key: "fa",  label: "Foundry Agents" }
];

const GROUP_COLORS = {
    ux:            { accent: "#FBAE40", text: "#000025" },   // Amber
    platforms:     { accent: "#00AEFF", text: "#FFFFFF" },   // Blue
    frameworks:    { accent: "#00FFFF", text: "#000025" },   // Cyan
    models:        { accent: "#3E1CA6", text: "#FFFFFF" },   // Purple
    orchestration: { accent: "#00BFA5", text: "#000025" },   // Teal
    knowledge:     { accent: "#2DADEB", text: "#000025" },   // Mid-Blue
    infra:         { accent: "#757070", text: "#FFFFFF" },   // Grey
    security:      { accent: "#F26B43", text: "#FFFFFF" },   // Coral
    governance:    { accent: "#C81DD4", text: "#FFFFFF" },   // Magenta
    management:    { accent: "#D0CECE", text: "#000025" }    // Silver
};

const DATA = {
    // ── UX & Channels ─────────────────────────────────────────────────
    "teams": {
        title: "Microsoft Teams",
        category: "User Experience & Channels",
        group: "ux",
        relevance: ["ab", "cs", "fa"],
        desc: "Primary channel for agent deployment and interaction. Supports channel agents, meeting agents, personal agents, and group chat agents. Declarative and custom engine agents surface here."
    },
    "copilot-chat": {
        title: "Copilot Chat (BizChat)",
        category: "User Experience & Channels",
        group: "ux",
        relevance: ["ab", "cs", "fa"],
        desc: "The main conversational interface for M365 Copilot and agents. Users discover, invoke, and interact with agents here."
    },
    "outlook": {
        title: "Microsoft Outlook",
        category: "User Experience & Channels",
        group: "ux",
        relevance: ["ab", "cs"],
        desc: "Agents can operate within Outlook for email triage, scheduling, and workflow automation. Notification and action capabilities for Agent 365 agents."
    },
    "office-apps": {
        title: "Microsoft Word / Excel / PowerPoint",
        category: "User Experience & Channels",
        group: "ux",
        relevance: ["ab", "cs"],
        desc: "Copilot agents operate within Office apps for document-level AI assistance. Declarative agents can surface in these applications."
    },
    "sp-surface": {
        title: "SharePoint",
        category: "User Experience & Channels",
        group: "ux",
        relevance: ["ab", "cs"],
        desc: "Agents can be published directly to SharePoint sites via Copilot Studio. Users interact with agents in context of shared documents and collaboration pages."
    },
    "web-channels": {
        title: "Web, SMS, Email, Telephony",
        category: "User Experience & Channels",
        group: "ux",
        relevance: ["cs", "fa"],
        desc: "Custom engine agents can be published to web chat, SMS, email, telephony, and 10+ other messaging channels via Azure Bot Service / M365 Agents SDK."
    },

    // ── Platforms & Orchestration ─────────────────────────────────────
    "agent-builder": {
        title: "M365 Copilot",
        category: "Agent Platforms & Orchestration",
        group: "platforms",
        relevance: ["ab"],
        desc: "Low-code agent building within Copilot Studio. Enables rapid deployment of declarative agents for Microsoft 365 scenarios."
    },
    "copilot-studio": {
        title: "Microsoft Copilot Studio",
        category: "Agent Platforms & Orchestration",
        group: "platforms",
        relevance: ["cs"],
        desc: "Unified platform for building, testing, and deploying agents. Provides visual authoring, plugin orchestration, and multi-channel publishing."
    },
    "foundry": {
        title: "Microsoft Foundry",
        category: "Agent Platforms & Orchestration",
        group: "platforms",
        relevance: ["fa"],
        desc: "Enterprise platform for building and managing AI agents at scale. Integrates with Azure infrastructure and provides advanced customization capabilities."
    },

    // ── Frameworks & SDKs ─────────────────────────────────────────────
    "m365-agents-sdk": {
        title: "M365 Agents SDK",
        category: "Frameworks & SDKs",
        group: "frameworks",
        relevance: ["cs", "fa"],
        desc: "SDK for building and integrating declarative agents with Microsoft 365 services. Provides templates, libraries, and multi-channel connectivity."
    },
    "agent-365-sdk": {
        title: "Agent 365 SDK",
        category: "Frameworks & SDKs",
        group: "frameworks",
        relevance: ["fa"],
        desc: "Specialized SDK for Agent 365 agent development. Includes observability, governance, and enterprise-grade agent lifecycle management."
    },
    "agent-framework": {
        title: "Microsoft Agent Framework",
        category: "Frameworks & SDKs",
        group: "frameworks",
        relevance: ["fa"],
        desc: "Core framework for agentic AI patterns. Provides tool calling, orchestration, and reasoning capabilities for custom agents."
    },
    "foundry-sdks": {
        title: "Foundry SDKs",
        category: "Frameworks & SDKs",
        group: "frameworks",
        relevance: ["fa"],
        desc: "Python, JavaScript, and other SDKs for building agents with Foundry. Includes advanced customization and model integration."
    },

    // ── AI Models & Intelligence ──────────────────────────────────────
    "azure-openai": {
        title: "Azure OpenAI Service",
        category: "AI Models & Intelligence",
        group: "models",
        relevance: ["fa"],
        desc: "Enterprise-grade access to OpenAI models including GPT-4, GPT-4 Turbo, and DALL-E. Powers agent reasoning and decision-making."
    },
    "model-catalog": {
        title: "Foundry Model Catalog",
        category: "AI Models & Intelligence",
        group: "models",
        relevance: ["fa"],
        desc: "Catalog of pre-trained and fine-tuned models available for agent deployment. Includes open-source and proprietary models."
    },

    // ── Integration & Automation ──────────────────────────────────────
    "power-automate": {
        title: "Power Automate",
        category: "Integration & Automation",
        group: "orchestration",
        relevance: ["cs"],
        desc: "Low-code workflow automation platform. Agents can trigger and compose Power Automate flows for business process automation."
    },
    "power-apps": {
        title: "Power Apps",
        category: "Integration & Automation",
        group: "orchestration",
        relevance: ["cs"],
        desc: "Low-code app development platform. Agents can invoke Power Apps or be invoked from Power Apps for enhanced automation."
    },
    "pp-connectors-action": {
        title: "Power Platform Connectors",
        category: "Integration & Automation",
        group: "orchestration",
        relevance: ["cs"],
        desc: "500+ pre-built connectors for integrating with SaaS and on-premises systems. Enables agents to orchestrate cross-system workflows."
    },
    "logic-apps": {
        title: "Azure Logic Apps",
        category: "Integration & Automation",
        group: "orchestration",
        relevance: ["fa"],
        desc: "Enterprise integration platform. Agents can trigger and manage Logic App workflows for complex orchestration scenarios."
    },
    "functions": {
        title: "Azure Functions",
        category: "Integration & Automation",
        group: "orchestration",
        relevance: ["fa"],
        desc: "Serverless compute platform for agent-triggered functions. Enables lightweight, on-demand task execution."
    },
    "openapi": {
        title: "OpenAPI Tools",
        category: "Integration & Automation",
        group: "orchestration",
        relevance: ["cs", "fa"],
        desc: "Support for OpenAPI-defined tools and APIs. Agents can invoke any OpenAPI-compliant service for extensibility."
    },
    "mcp": {
        title: "Model Context Protocol (MCP)",
        category: "Integration & Automation",
        group: "orchestration",
        relevance: ["cs", "fa"],
        desc: "Open protocol for agents to discover and invoke tools. Enables standardized, composable agent capabilities."
    },
    "a2a": {
        title: "Agent2Agent Protocol (A2A)",
        category: "Integration & Automation",
        group: "orchestration",
        relevance: ["cs", "fa"],
        desc: "Open protocol for agent-to-agent communication and task delegation. Enables multi-agent architectures where independently deployed agents discover and collaborate with each other across platforms."
    },

    // ── Knowledge & Data ──────────────────────────────────────────────
    "ms-graph": {
        title: "Microsoft Graph",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["ab", "cs", "fa"],
        desc: "Universal API for Microsoft 365 data. Enables agents to access and act on email, calendar, teams, documents, and organizational data."
    },
    "graph-connectors": {
        title: "Graph Connectors",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["ab", "cs"],
        desc: "Framework for ingesting 3rd-party data into Microsoft Graph. Makes external data searchable and accessible to agents."
    },
    "ai-search": {
        title: "Azure AI Search",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["fa"],
        desc: "Full-text and semantic search service. Powers agent RAG (retrieval-augmented generation) for knowledge-grounded responses."
    },
    "foundry-iq": {
        title: "Foundry IQ",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["fa"],
        desc: "Intelligence platform for Foundry. Enables agents to query structured and unstructured data with advanced analytics."
    },
    "fabric-iq": {
        title: "Fabric IQ",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["cs"],
        desc: "Business intelligence and analytics for Fabric data. Agents can leverage Fabric analytics for insights and decision-making."
    },
    "work-iq": {
        title: "Work IQ",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["ab", "cs"],
        desc: "Organizational intelligence platform. Provides agents with context about people, processes, and work patterns."
    },
    "sharepoint": {
        title: "SharePoint Online",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["ab", "cs", "fa"],
        desc: "Content repository and collaboration hub. Agents can read, search, and update SharePoint content."
    },
    "dataverse": {
        title: "Microsoft Dataverse",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["cs"],
        desc: "Low-code data platform for enterprise applications. Agents can read and write Dataverse records for business logic."
    },
    "fabric": {
        title: "Microsoft Fabric / OneLake",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["fa"],
        desc: "Unified analytics platform with OneLake as the data lakehouse. Enables agents to access and process enterprise data at scale."
    },
    "pp-connectors-data": {
        title: "Power Platform Connectors",
        category: "Knowledge & Data",
        group: "knowledge",
        relevance: ["cs"],
        desc: "Data connectors for integrating with external databases and services. Extends agent data access capabilities."
    },

    // ── Infrastructure & Compute ──────────────────────────────────────
    "app-service": {
        title: "Azure App Service",
        category: "Infrastructure & Compute",
        group: "infra",
        relevance: ["fa"],
        desc: "Managed platform for hosting agent APIs and custom agent services. Provides scalability and enterprise features."
    },
    "container-apps": {
        title: "Azure Container Apps / AKS",
        category: "Infrastructure & Compute",
        group: "infra",
        relevance: ["fa"],
        desc: "Containerized compute for agents. Azure Container Apps for microservices, AKS for Kubernetes-based deployments."
    },
    "cosmos-db": {
        title: "Azure Cosmos DB",
        category: "Infrastructure & Compute",
        group: "infra",
        relevance: ["fa"],
        desc: "Globally distributed, scalable database. Suitable for agent state persistence and conversation history."
    },
    "vnets": {
        title: "Azure Virtual Networks",
        category: "Infrastructure & Compute",
        group: "infra",
        relevance: ["fa"],
        desc: "Networking infrastructure for agents. Enables secure connectivity and network segmentation."
    },
    "key-vault": {
        title: "Azure Key Vault",
        category: "Infrastructure & Compute",
        group: "infra",
        relevance: ["fa"],
        desc: "Secrets and key management service. Agents securely access API keys, credentials, and certificates."
    },

    // ── Security & Identity ───────────────────────────────────────────
    "entra-id": {
        title: "Microsoft Entra ID",
        category: "Security & Identity",
        group: "security",
        relevance: ["ab", "cs", "fa"],
        desc: "Identity and access management platform. Enables authentication and authorization for agent users and services."
    },
    "entra-agent-id": {
        title: "Entra Agent ID (Preview)",
        category: "Security & Identity",
        group: "security",
        relevance: ["cs", "fa"],
        desc: "Specialized identity management for agents. Enables agent-to-resource authentication in enterprise scenarios."
    },
    "entra-governance": {
        title: "Entra ID Governance",
        category: "Security & Identity",
        group: "security",
        relevance: ["ab", "cs", "fa"],
        desc: "Identity governance and lifecycle management. Ensures agents and their access are properly governed."
    },
    "entra-protection": {
        title: "Entra ID Protection",
        category: "Security & Identity",
        group: "security",
        relevance: ["ab", "cs", "fa"],
        desc: "Risk-based protection for identity accounts. Detects and remediates compromised agent credentials."
    },
    "entra-ca": {
        title: "Entra Conditional Access",
        category: "Security & Identity",
        group: "security",
        relevance: ["ab", "cs", "fa"],
        desc: "Granular access control policies. Enforces security requirements for agent access to resources."
    },
    "global-secure-access": {
        title: "Global Secure Access",
        category: "Security & Identity",
        group: "security",
        relevance: ["fa"],
        desc: "Zero-trust network access for agents. Secures agent connectivity to Microsoft and third-party resources."
    },
    "rbac": {
        title: "RBAC (Azure & Power Platform)",
        category: "Security & Identity",
        group: "security",
        relevance: ["ab", "cs", "fa"],
        desc: "Role-based access control. Limits agent permissions to minimal required resources."
    },
    "defender-cloud": {
        title: "Defender for Cloud & Cloud Apps",
        category: "Security & Identity",
        group: "security",
        relevance: ["fa"],
        desc: "Cloud security monitoring and threat detection. Monitors agent activity and detects anomalies."
    },
    "defender-xdr": {
        title: "Defender XDR",
        category: "Security & Identity",
        group: "security",
        relevance: ["ab", "cs", "fa"],
        desc: "Extended detection and response platform. Correlates agent-related security events across the environment."
    },
    "defender-office": {
        title: "Defender for Office 365",
        category: "Security & Identity",
        group: "security",
        relevance: ["ab", "cs"],
        desc: "Email and collaboration security. Protects against phishing and malware in agent-generated messages."
    },

    // ── Governance & Compliance ───────────────────────────────────────
    "purview": {
        title: "Microsoft Purview",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Unified governance platform. Enables data governance for information accessed and generated by agents."
    },
    "purview-dspm": {
        title: "Purview DSPM",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Data Security Posture Management. Discovers and classifies data accessed by agents."
    },
    "purview-dlp": {
        title: "Purview DLP",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Data Loss Prevention. Prevents agents from exfiltrating sensitive data."
    },
    "purview-ip": {
        title: "Purview Information Protection",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Data classification and labeling. Applies sensitivity labels to agent-generated content."
    },
    "purview-irm": {
        title: "Purview Insider Risk Management",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Insider risk detection. Monitors for risky agent behaviors and configurations."
    },
    "purview-cc": {
        title: "Purview Communications Compliance",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Communication monitoring and compliance. Ensures agent communications comply with policies."
    },
    "purview-audit": {
        title: "Purview Audit",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Audit logging and investigation. Records all agent actions for compliance and forensics."
    },
    "purview-ediscovery": {
        title: "Purview eDiscovery",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Legal hold and e-discovery capabilities. Preserves agent-related data for litigation and investigations."
    },
    "purview-dlm": {
        title: "Purview Data Lifecycle Management",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Retention and deletion policies. Manages lifecycle of agent-generated and accessed data."
    },
    "purview-cm": {
        title: "Purview Compliance Manager",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Compliance assessment and tracking. Monitors agent deployments against regulatory requirements."
    },
    "foundry-eval": {
        title: "Foundry Evaluations",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["fa"],
        desc: "Evaluation framework for agent performance and safety. Tests agents against quality and compliance metrics."
    },
    "cs-moderation": {
        title: "Copilot Studio Moderation",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["cs"],
        desc: "Built-in content moderation for agents. Filters inappropriate topics and enforces safety policies."
    },
    "content-safety": {
        title: "Azure AI Content Safety",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["fa"],
        desc: "Service for detecting and moderating harmful content in agent inputs and outputs. Ensures agents comply with usage policies."
    },
    "a365-access": {
        title: "Agent Access & Sharing Policies",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Fine-grained access control and sharing policies for Agent 365 agents. Ensures proper data protection."
    },
    "a365-compliance": {
        title: "Agent Compliance Templates",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["ab", "cs", "fa"],
        desc: "Pre-configured compliance templates for Agent 365 agents. Ensures agents meet regulatory requirements."
    },
    "a365-mcp-mgmt": {
        title: "MCP Server Management",
        category: "Governance & Compliance",
        group: "governance",
        relevance: ["cs", "fa"],
        desc: "Centralized management platform for MCP servers. Provides governance and lifecycle management of agent tool integrations."
    },

    // ── Management & Observability ────────────────────────────────────
    "m365-admin": {
        title: "M365 Admin Center",
        category: "Management & Observability",
        group: "management",
        relevance: ["ab", "cs"],
        desc: "Central administration portal for Microsoft 365. Enables agent deployment and user management."
    },
    "pp-admin": {
        title: "Power Platform Admin Center",
        category: "Management & Observability",
        group: "management",
        relevance: ["cs"],
        desc: "Administration for Power Platform. Manages Power Automate flows and agent integrations."
    },
    "azure-portal": {
        title: "Azure / Foundry Portal",
        category: "Management & Observability",
        group: "management",
        relevance: ["fa"],
        desc: "Azure resource management and Foundry administration. Manages agent infrastructure and services."
    },
    "intune": {
        title: "Microsoft Intune",
        category: "Management & Observability",
        group: "management",
        relevance: ["ab", "cs"],
        desc: "Device and application management. Manages agent deployment to devices and updates."
    },
    "app-insights": {
        title: "Application Insights",
        category: "Management & Observability",
        group: "management",
        relevance: ["fa"],
        desc: "Application performance monitoring. Tracks agent API performance, latency, and errors."
    },
    "a365-observability": {
        title: "Agent 365 Observability SDK",
        category: "Management & Observability",
        group: "management",
        relevance: ["cs", "fa"],
        desc: "Specialized SDK for observability of Agent 365 agents. Provides metrics, logs, and distributed tracing."
    },
    "cs-analytics": {
        title: "Copilot Studio Analytics",
        category: "Management & Observability",
        group: "management",
        relevance: ["cs"],
        desc: "Usage analytics for Copilot Studio agents. Tracks agent adoption and user engagement."
    },
    "activity-explorer": {
        title: "Purview Activity Explorer",
        category: "Management & Observability",
        group: "management",
        relevance: ["ab", "cs", "fa"],
        desc: "Activity logging and investigation. Provides detailed audit trail of agent actions."
    },
    "viva-insights": {
        title: "Viva Insights",
        category: "Management & Observability",
        group: "management",
        relevance: ["ab", "cs"],
        desc: "Organizational insights platform. Provides analytics on agent impact on organizational processes."
    },
    "a365-catalog": {
        title: "Agent Catalog",
        category: "Management & Observability",
        group: "management",
        relevance: ["ab", "cs", "fa"],
        desc: "Central registry and discovery platform for agents. Enables governance, sharing, and reuse of agents across the organization."
    },
    "a365-registry": {
        title: "Agent Registry",
        category: "Management & Observability",
        group: "management",
        relevance: ["ab", "cs", "fa"],
        desc: "Central registry of all Agent 365 agents. Tracks inventory, ownership, and metadata."
    },
    "a365-map": {
        title: "Agent Map",
        category: "Management & Observability",
        group: "management",
        relevance: ["ab", "cs", "fa"],
        desc: "Visual mapping of agent relationships and dependencies. Shows how agents interact and interconnect."
    },
    "a365-approvals": {
        title: "Agent Approvals & Lifecycle",
        category: "Management & Observability",
        group: "management",
        relevance: ["ab", "cs", "fa"],
        desc: "Approval workflow and lifecycle management for Agent 365 agents. Controls deployment and retirement."
    }
};

// ── Horizontal Layers (top to bottom) ──────────────────────────────

const LAYERS = [
    { id: "ux",            pills: ["teams", "copilot-chat", "outlook", "office-apps", "sp-surface", "web-channels"] },
    { id: "platforms",     pills: ["agent-builder", "copilot-studio", "foundry"] },
    { id: "frameworks",    pills: ["m365-agents-sdk", "agent-365-sdk", "agent-framework", "foundry-sdks"] },
    { id: "models",        pills: ["azure-openai", "model-catalog"] },
    { id: "orchestration", pills: ["power-automate", "power-apps", "pp-connectors-action", "logic-apps", "functions", "openapi", "mcp", "a2a"] },
    { id: "knowledge",     pills: ["ms-graph", "graph-connectors", "ai-search", "foundry-iq", "fabric-iq", "work-iq", "sharepoint", "dataverse", "fabric", "pp-connectors-data"] },
    { id: "infra",         pills: ["app-service", "container-apps", "cosmos-db", "vnets", "key-vault"] }
];

// ── Cross-Cutting Vertical Bars (right side) ───────────────────────

const SECURITY_GROUPS = [
    { heading: "Identity & Access",  items: ["entra-id", "entra-agent-id", "entra-governance", "entra-protection", "entra-ca", "rbac", "global-secure-access"] },
    { heading: "Threat Protection",  items: ["defender-cloud", "defender-xdr", "defender-office"] }
];

const GOVERNANCE_GROUPS = [
    { heading: "Data Protection",       items: ["purview", "purview-dspm", "purview-dlp", "purview-ip"] },
    { heading: "Risk & Communications", items: ["purview-irm", "purview-cc"] },
    { heading: "Audit & Records",       items: ["purview-audit", "purview-ediscovery", "purview-dlm", "purview-cm"] },
    { heading: "Responsible AI",        items: ["foundry-eval", "cs-moderation", "content-safety"] },
    { heading: "Agent Policies",        items: ["a365-access", "a365-compliance", "a365-mcp-mgmt"] }
];

const MANAGEMENT_GROUPS = [
    { heading: "Admin Portals",          items: ["m365-admin", "pp-admin", "azure-portal", "intune"] },
    { heading: "Monitoring & Analytics", items: ["app-insights", "a365-observability", "cs-analytics", "activity-explorer", "viva-insights"] },
    { heading: "Agent Lifecycle",        items: ["a365-catalog", "a365-registry", "a365-map", "a365-approvals"] }
];
