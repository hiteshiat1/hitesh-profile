The previous localhost link was internal to my workspace. Use the following master prompt directly in Codex inside VS Code.

**Codex Build Prompt**

```text
You are working inside my VS Code repository.

Build a production-ready personal portfolio website for:

Hitesh Kotamraju
Senior Azure Cloud, DevOps and Reliability Engineer

The website will be linked from my CV and viewed primarily by recruiters, hiring managers, engineering managers and CTOs.

IMPORTANT WORKFLOW

1. Inspect the existing repository before changing anything.
2. Open and visually analyse https://ngtl.tech as the design reference.
3. Reuse its design language:
   - colour palette
   - typography style
   - navigation treatment
   - section spacing
   - button styling
   - borders and cards
   - background effects
   - animations
   - scroll transitions
   - responsive behaviour
4. Do not copy NGTL’s company content.
5. Adapt the design to a senior Azure engineer’s personal portfolio.
6. If the repository is empty, create the project using:
   - Next.js latest stable version
   - TypeScript
   - Tailwind CSS
   - Framer Motion
   - Lucide React icons
7. Use reusable components and structured content data.
8. Implement the complete website. Do not stop after creating a plan.

DESIGN DIRECTION

The finished site should feel like a personal version of NGTL:

- Dark, polished and technology-focused
- Professional enough for enterprise recruiters
- Strong contrast and restrained use of accent colours
- Subtle grid, glow or technical background treatments where NGTL uses them
- Large, clean headings
- Compact supporting text
- Smooth reveal animations
- Animated technical elements
- No generic portfolio template appearance
- No excessive gradients, glass cards or decorative blobs
- No stock photographs
- No fake customer logos
- No fake metrics or testimonials

Extract the exact font family and primary colours from NGTL when technically possible. If external fonts are used, load them properly with next/font.

Create CSS design tokens for:

- page background
- elevated background
- card background
- primary text
- secondary text
- muted text
- border colour
- primary accent
- secondary accent
- success colour
- content width
- section spacing
- card radius

SITE STRUCTURE

Build this as a responsive single-page website with anchored navigation.

Navigation:

- HK logo or “Hitesh K.”
- Profile
- Azure
- Projects
- Architecture
- Reliability
- Contact
- Download CV button

The navigation should be sticky and change subtly after scrolling.

MOBILE NAVIGATION

- Compact header
- Accessible menu button using a Lucide icon
- Full-width mobile navigation panel
- Close the menu after selecting a link
- Prevent background scrolling while the menu is open

SECTION 1: HERO

Eyebrow:
SENIOR AZURE CLOUD, DEVOPS & RELIABILITY ENGINEER

Main heading:
I build secure, automated and reliable Azure platforms.

Supporting copy:
I help engineering teams onboard, migrate and operate applications on Microsoft Azure through secure cloud foundations, infrastructure as code, automated delivery and measurable reliability.

Add these availability indicators:

- Contract roles only
- Inside or Outside IR35
- Remote or London hybrid
- British passport holder
- Available across UK, EU and US working hours

Primary CTA:
View My Work

Secondary CTA:
Discuss a Contract

Also add:

- Download CV control
- LinkedIn icon placeholder
- Email icon placeholder
- An animated Azure platform or infrastructure visual
- A subtle availability indicator

Do not use a stock hero image. Create a purposeful technical visual using lightweight HTML, CSS or SVG showing:

Users → Entra ID → Azure Platform → Applications → Monitoring

Animate the data flow subtly. Respect prefers-reduced-motion.

SECTION 2: PROFILE

Heading:
Engineering cloud platforms that teams can operate confidently.

Copy:
I am a senior cloud and platform engineer specialising in Azure architecture, DevOps, infrastructure automation, application delivery, data platforms and site reliability engineering.

I work across the complete platform lifecycle: establishing Azure foundations, migrating workloads, automating infrastructure and deployments, improving observability and helping teams define measurable reliability targets.

Add a compact skills strip:

- Azure
- Kubernetes
- Terraform
- GitHub Actions
- Azure DevOps
- Entra ID
- Networking
- PostgreSQL
- Azure Data Factory
- Grafana
- ELK
- FinOps
- SRE
- AI-assisted engineering

SECTION 3: WHAT I CAN DO IN AZURE

Present these as six polished capability modules. Every module must include a practical sample use case.

1. Azure Onboarding

Capabilities:
- Azure landing zones
- Subscription and resource organisation
- AKS
- Virtual machines
- App Service
- Container Apps
- Entra ID authentication
- VNets
- NSGs
- VPN connectivity
- Private Link
- Routing
- On-premises connectivity

Sample use case:
Establish a secure Azure platform for a development team, including subscription governance, private networking, Entra ID access, application hosting and infrastructure automation.

2. Azure Migration

Capabilities:
- On-premises workload discovery
- Application migration planning
- Database migration
- Network dependency mapping
- Cutover planning
- Validation and rollback
- Post-migration optimisation

Clarification:
This service excludes Microsoft 365 and Entra ID tenant migration.

Sample use case:
Move an on-premises application and database to Azure while preserving private connectivity, security controls and operational visibility.

3. Azure Cloud Engineering

Capabilities:
- Azure RBAC
- Key Vault
- Service principals
- Managed identities
- Entra ID integration
- Database Entra ID authentication
- Infrastructure as code
- Application deployments
- Database activities
- SLOs and SLIs
- FinOps
- Azure Monitor
- ELK
- Grafana

Sample use case:
Build a governed application platform with Terraform, managed identities, Key Vault, private database access, automated deployment and complete monitoring.

4. Data Platform Engineering

Capabilities:
- Data extraction
- Azure Data Factory
- XML transformation
- Azure Storage integration
- PostgreSQL and SQL integration
- Secure hybrid data movement
- Pipeline monitoring

Sample use case:
Extract XML data from an on-premises system, transform it into relational records and load it securely into PostgreSQL hosted in Azure.

5. DevOps in Azure

Capabilities:
- GitHub organisation setup
- Repository security
- Teams and users
- SSO
- Secrets
- Environment protection
- Infrastructure delivery
- Application delivery
- CI/CD pipelines
- Deployment approvals
- Release automation

Sample use case:
Create a secure delivery platform that automatically tests, scans and deploys infrastructure and applications through controlled environments.

6. Reliability Engineering

Capabilities:
- SLOs
- SLIs
- Error budgets
- Azure Monitor
- Log Analytics
- ELK
- Grafana
- Alert design
- Incident readiness
- Capacity planning
- Resilience
- Backup and recovery

Sample use case:
Define reliability objectives for a customer-facing application and implement dashboards, alerts, recovery controls and operational runbooks.

SECTION 4: SELECTED PROJECTS

Build detailed case-study sections, not small generic project cards.

CASE STUDY 1

Title:
Mainframe XML to Azure PostgreSQL

Challenge:
A proof of concept was required to extract XML data from an on-premises mainframe system, transform it into relational table structures and load it into an externally hosted Azure PostgreSQL database.

Solution:
- Secure mainframe data extraction
- XML parsing and validation
- Python transformation pipeline
- Relational data mapping
- Azure PostgreSQL integration
- Logging, validation and failure handling
- AI-assisted implementation using Claude

Outcome:
Typical POC estimate: 3+ weeks
Delivered: 1.5 days

Important wording:
Present this as an example of accelerating delivery through AI-assisted engineering. Do not imply that validation, security or engineering judgement were delegated to AI.

Architecture diagram:

On-Premises Mainframe
→ Secure Extraction
→ XML Validation
→ Python Transformation
→ Azure PostgreSQL
→ Monitoring and Reconciliation

CASE STUDY 2

Title:
Self-Service Staging Deployment Platform

Challenge:
Developers and testers depended on DevOps or SRE engineers to perform staging deployments. Requests were sent through Slack and could block teams for hours or days.

Solution:
A self-service deployment portal built using Next.js and Python.

Capabilities:
- Entra ID authentication
- Role-based authorisation
- GitHub integration
- Application selection
- Environment selection
- Version selection
- Deployment execution
- Deployment status
- Audit history
- Environment protection

Outcome:
Approved users can perform controlled self-service deployments without waiting for an operations handoff.

Use DEV, QA and UAT as the main self-service environments.

Do not claim unrestricted self-service production deployment. Production should require approval or elevated permissions.

Architecture diagram:

User
→ Entra ID
→ Next.js Portal
→ Python API
→ GitHub Workflow
→ Target Environment
→ Status and Audit Log

SECTION 5: ARCHITECTURE

Create a dedicated architecture showcase.

Include three diagrams:

1. Secure Azure Application Platform

Users
→ Front Door
→ Private Application Platform
→ Managed Database

Supporting services:
Entra ID, Key Vault, Azure Monitor, Private Endpoints

2. Hybrid Data Integration

On-Premises Source
→ Secure Connectivity
→ Azure Data Factory
→ Storage or Transformation
→ Azure Database
→ Monitoring

3. CI/CD Delivery Platform

Developer
→ GitHub Pull Request
→ Test and Security Checks
→ Environment Approval
→ Terraform or Application Deployment
→ Azure Runtime
→ Observability

IMPLEMENTATION REQUIREMENTS FOR DIAGRAMS

- Build diagrams as responsive React components.
- Use SVG or structured HTML and CSS.
- Do not render diagrams as screenshots.
- Use clear labels and accessible descriptions.
- Use animated connector lines only when motion is enabled.
- Stack nodes vertically on narrow mobile screens.
- Ensure text never clips or overlaps.

SECTION 6: RELIABILITY

Heading:
Reliability designed into the platform.

Introduce these principles:

Measurable
Service-level indicators aligned with user outcomes.

Observable
Logs, metrics, traces, dashboards and actionable alerts.

Recoverable
Tested rollback, backup and disaster recovery paths.

Repeatable
Version-controlled infrastructure and automated delivery.

Secure
Identity-first access, private networking and managed secrets.

Cost-aware
Budgets, tagging, rightsizing and FinOps visibility.

Add an example reliability panel containing:

- Availability SLO: 99.9%
- Deployment success rate
- Request latency
- Error rate
- Recovery time objective
- Recovery point objective

Label this clearly as an illustrative reliability framework, not actual production performance.

SECTION 7: AI-ASSISTED ENGINEERING

Heading:
Faster delivery, with engineering judgement retained.

Copy:
I use GitHub Copilot, Claude and Gemini to accelerate investigation, implementation, testing and documentation. Architecture decisions, security controls and production validation remain human-owned.

Show four stages:

1. Investigate
Analyse unfamiliar systems and identify integration paths.

2. Prototype
Build and test proof-of-concept implementations quickly.

3. Validate
Generate test scenarios and challenge failure assumptions.

4. Operationalise
Add security, monitoring, documentation and repeatable delivery.

Avoid phrases such as “AI replaces engineers” or “10x engineer”.

SECTION 8: HOW I WORK

Job type:
Contract only

Outside IR35:
Available through SANSS Consulting Ltd

Inside IR35:
Can work through the client’s preferred umbrella company

Remote:
Available across UK, EU and US working hours

Hybrid:
London or Greater London, one or two office days per week

Work authorisation:
British passport holder

Engagement areas:
- Azure platform engineering
- Azure migration
- DevOps transformation
- Cloud reliability
- Data platform integration
- Infrastructure automation

SECTION 9: CONTACT

Heading:
Need an Azure engineer who can own delivery?

Supporting copy:
I am available for Azure platform, migration, DevOps, data engineering and reliability-focused contract opportunities.

Add placeholders through a single editable configuration file:

- email
- phone
- LinkedIn URL
- CV file path
- profile photograph
- location
- availability status

Do not display text such as “email to be added” in the final UI.

If a value is empty:
- hide its control cleanly
- do not leave an empty gap
- do not render a broken link

CONFIGURATION

Create a content or configuration file such as:

src/data/profile.ts

All personal details, skills, capability text, projects, links and availability information should be editable from this file without editing components.

SEO

Implement:

- Title: Hitesh Kotamraju | Azure Cloud, DevOps & Reliability Engineer
- Meta description
- Open Graph metadata
- Twitter metadata
- Canonical URL placeholder
- Person JSON-LD
- ProfessionalService JSON-LD where appropriate
- robots.txt
- sitemap.xml
- favicon placeholder
- semantic heading hierarchy

ACCESSIBILITY

- Meet WCAG AA contrast requirements
- Full keyboard navigation
- Visible focus states
- Accessible mobile navigation
- Accessible diagram descriptions
- Semantic HTML
- Descriptive button and link labels
- Honour prefers-reduced-motion
- Do not rely only on colour to communicate state

ANIMATION

Match NGTL’s animation character:

- restrained hero entrance
- staggered section reveal
- subtle hover movement
- animated diagram connections
- navigation transition on scroll
- no constant distracting movement
- no scroll hijacking
- no heavy 3D scene
- no long page-loader animation

PERFORMANCE

- Target Lighthouse scores of at least 90
- Avoid unnecessary dependencies
- Optimise fonts
- Use server components where practical
- Minimise client-side JavaScript
- Prevent cumulative layout shift
- Lazy-load below-the-fold visual elements
- Do not use remote images without proper configuration

RESPONSIVE ACCEPTANCE CRITERIA

Test at:

- 375 × 812
- 768 × 1024
- 1440 × 900

Requirements:

- No horizontal overflow
- No overlapping text
- No clipped diagrams
- No broken navigation
- Buttons remain usable
- Capability content remains readable
- Architecture diagrams stack appropriately
- Contact controls hide cleanly when data is absent

DELIVERY REQUIREMENTS

1. Implement the complete website.
2. Run linting.
3. Run type checking.
4. Run the production build.
5. Fix all errors and warnings caused by the implementation.
6. Start the local development server.
7. Tell me the exact local URL.
8. List the files created or changed.
9. Explain where I should add:
   - email
   - phone number
   - LinkedIn URL
   - CV
   - profile photograph
10. Do not publish or deploy without asking me first.
11. Do not finish with only recommendations or mock code.
```

This version also corrects one important issue in the original content: self-service should cover `DEV/QA/UAT`; production deployment should retain an approval gate. That will sound considerably more credible to engineering managers.
