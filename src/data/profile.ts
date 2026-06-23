export const profile = {
  name: "Hitesh Kotamraju",
  shortName: "Hitesh K.",
  role: "Senior Azure Cloud, DevOps & Reliability Engineer",
  email: "hitesh.kotamraju@gmail.com",
  phone: "+447551375727",
  linkedInUrl: "",
  cvPath: "",
  profilePhoto: "",
  location: "London, United Kingdom",
  availabilityStatus: "Available for contract opportunities",
  canonicalUrl: "https://hitesh-profile-alpha.vercel.app",
  intro:
    "I help engineering teams onboard, migrate and operate applications on Microsoft Azure through secure cloud foundations, infrastructure as code, automated delivery and measurable reliability.",
  availability: [
    "Contract roles only",
    "Inside or Outside IR35",
    "Remote or London hybrid",
    "British passport holder",
    "Available across UK, EU and US working hours",
  ],
  profileCopy: [
    "I am a senior cloud and platform engineer specialising in Azure architecture, DevOps, infrastructure automation, application delivery, data platforms and site reliability engineering.",
    "I work across the complete platform lifecycle: establishing Azure foundations, migrating workloads, automating infrastructure and deployments, improving observability and helping teams define measurable reliability targets.",
  ],
  skills: [
    "Azure",
    "Kubernetes",
    "Terraform",
    "GitHub Actions",
    "Azure DevOps",
    "Entra ID",
    "Networking",
    "PostgreSQL",
    "Azure Data Factory",
    "Grafana",
    "ELK",
    "FinOps",
    "SRE",
    "AI-assisted engineering",
  ],
  capabilities: [
    {
      number: "01",
      title: "Azure Onboarding",
      description:
        "Establish secure, governed foundations that development teams can use without platform friction.",
      capabilities: [
        "Azure landing zones",
        "Subscription and resource organisation",
        "AKS, VMs, App Service & Container Apps",
        "Entra ID authentication",
        "VNets, NSGs, VPN & Private Link",
        "Routing and on-premises connectivity",
      ],
      useCase:
        "Establish a secure Azure platform for a development team, including subscription governance, private networking, Entra ID access, application hosting and infrastructure automation.",
    },
    {
      number: "02",
      title: "Azure Migration",
      description:
        "Move applications and data with dependency visibility, controlled cutover and operational continuity.",
      capabilities: [
        "Workload discovery",
        "Application migration planning",
        "Database migration",
        "Network dependency mapping",
        "Cutover, validation and rollback",
        "Post-migration optimisation",
      ],
      note: "Excludes Microsoft 365 and Entra ID tenant migration.",
      useCase:
        "Move an on-premises application and database to Azure while preserving private connectivity, security controls and operational visibility.",
    },
    {
      number: "03",
      title: "Azure Cloud Engineering",
      description:
        "Build identity-first application platforms with automation, private access and complete telemetry.",
      capabilities: [
        "RBAC, Key Vault & managed identities",
        "Entra ID and database authentication",
        "Infrastructure as code",
        "Application and database delivery",
        "SLOs, SLIs and FinOps",
        "Azure Monitor, ELK and Grafana",
      ],
      useCase:
        "Build a governed application platform with Terraform, managed identities, Key Vault, private database access, automated deployment and complete monitoring.",
    },
    {
      number: "04",
      title: "Data Platform Engineering",
      description:
        "Design secure hybrid data pipelines from extraction and transformation through to monitoring.",
      capabilities: [
        "Data extraction",
        "Azure Data Factory",
        "XML transformation",
        "Azure Storage integration",
        "PostgreSQL and SQL integration",
        "Secure hybrid data movement",
      ],
      useCase:
        "Extract XML data from an on-premises system, transform it into relational records and load it securely into PostgreSQL hosted in Azure.",
    },
    {
      number: "05",
      title: "DevOps in Azure",
      description:
        "Create secure delivery systems with controlled environments, automated checks and auditable releases.",
      capabilities: [
        "GitHub organisation and repository security",
        "Teams, users and SSO",
        "Secrets and environment protection",
        "Infrastructure and application delivery",
        "CI/CD pipelines",
        "Approvals and release automation",
      ],
      useCase:
        "Create a secure delivery platform that automatically tests, scans and deploys infrastructure and applications through controlled environments.",
    },
    {
      number: "06",
      title: "Reliability Engineering",
      description:
        "Turn reliability into measurable objectives, practical controls and repeatable operations.",
      capabilities: [
        "SLOs, SLIs and error budgets",
        "Azure Monitor and Log Analytics",
        "ELK, Grafana and alert design",
        "Incident readiness",
        "Capacity and resilience planning",
        "Backup and recovery",
      ],
      useCase:
        "Define reliability objectives for a customer-facing application and implement dashboards, alerts, recovery controls and operational runbooks.",
    },
  ],
  projects: [
    {
      number: "01",
      title: "Mainframe XML to Azure PostgreSQL",
      type: "Data engineering proof of concept",
      challenge:
        "A proof of concept was required to extract XML data from an on-premises mainframe system, transform it into relational table structures and load it into an externally hosted Azure PostgreSQL database.",
      solution: [
        "Secure mainframe data extraction",
        "XML parsing and validation",
        "Python transformation pipeline",
        "Relational data mapping",
        "Azure PostgreSQL integration",
        "Logging, validation and failure handling",
        "AI-assisted implementation using Claude",
      ],
      outcomeLabel: "Delivery acceleration",
      outcome: "Typical POC estimate: 3+ weeks. Delivered: 1.5 days.",
      outcomeNote:
        "AI accelerated investigation and implementation; validation, security and engineering judgement remained human-owned.",
      diagram: [
        "On-Premises Mainframe",
        "Secure Extraction",
        "XML Validation",
        "Python Transformation",
        "Azure PostgreSQL",
        "Monitoring & Reconciliation",
      ],
    },
    {
      number: "02",
      title: "Self-Service Staging Deployment Platform",
      type: "Internal developer platform",
      challenge:
        "Developers and testers depended on DevOps or SRE engineers to perform staging deployments. Slack requests could block teams for hours or days.",
      solution: [
        "Next.js portal and Python API",
        "Entra ID authentication",
        "Role-based authorisation",
        "GitHub workflow integration",
        "Application, environment and version selection",
        "Deployment status and audit history",
        "Protected production approval path",
      ],
      outcomeLabel: "Operational outcome",
      outcome:
        "Approved users can deploy to DEV, QA and UAT without waiting for an operations handoff.",
      outcomeNote:
        "Production remains protected by approval or elevated permissions.",
      diagram: [
        "User",
        "Entra ID",
        "Next.js Portal",
        "Python API",
        "GitHub Workflow",
        "Target Environment",
        "Status & Audit Log",
      ],
    },
  ],
  architecture: [
    {
      title: "Secure Azure Application Platform",
      description:
        "Internet-facing entry with private application and data tiers, identity-first access and centralised secrets.",
      nodes: [
        "Users",
        "Front Door",
        "Private Application Platform",
        "Managed Database",
      ],
      services: ["Entra ID", "Key Vault", "Azure Monitor", "Private Endpoints"],
    },
    {
      title: "Hybrid Data Integration",
      description:
        "Private, monitored data movement from on-premises sources into governed Azure storage and databases.",
      nodes: [
        "On-Premises Source",
        "Secure Connectivity",
        "Azure Data Factory",
        "Storage / Transformation",
        "Azure Database",
        "Monitoring",
      ],
      services: [],
    },
    {
      title: "CI/CD Delivery Platform",
      description:
        "A controlled path from pull request to observable Azure runtime with checks and approvals.",
      nodes: [
        "Developer",
        "GitHub Pull Request",
        "Test & Security Checks",
        "Environment Approval",
        "Terraform / App Deployment",
        "Azure Runtime",
        "Observability",
      ],
      services: [],
    },
  ],
  reliabilityPrinciples: [
    ["Measurable", "Service-level indicators aligned with user outcomes."],
    ["Observable", "Logs, metrics, traces, dashboards and actionable alerts."],
    ["Recoverable", "Tested rollback, backup and disaster recovery paths."],
    ["Repeatable", "Version-controlled infrastructure and automated delivery."],
    ["Secure", "Identity-first access, private networking and managed secrets."],
    ["Cost-aware", "Budgets, tagging, rightsizing and FinOps visibility."],
  ],
  reliabilityMetrics: [
    ["Availability SLO", "99.9%"],
    ["Deployment success", "Measured"],
    ["Request latency", "Tracked"],
    ["Error rate", "Budgeted"],
    ["Recovery time objective", "Defined"],
    ["Recovery point objective", "Defined"],
  ],
  aiStages: [
    ["Investigate", "Analyse unfamiliar systems and identify integration paths."],
    ["Prototype", "Build and test proof-of-concept implementations quickly."],
    ["Validate", "Generate test scenarios and challenge failure assumptions."],
    ["Operationalise", "Add security, monitoring, documentation and repeatable delivery."],
  ],
  workingDetails: [
    ["Job type", "Contract only"],
    ["Outside IR35", "Available through SANSS Consulting Ltd"],
    ["Inside IR35", "Can work through the client’s preferred umbrella company"],
    ["Remote", "Available across UK, EU and US working hours"],
    ["Hybrid", "London or Greater London, one or two office days per week"],
    ["Work authorisation", "British passport holder"],
  ],
  engagementAreas: [
    "Azure platform engineering",
    "Azure migration",
    "DevOps transformation",
    "Cloud reliability",
    "Data platform integration",
    "Infrastructure automation",
  ],
} as const;

export type Profile = typeof profile;
