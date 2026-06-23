import {
  ArrowDown,
  ArrowRight,
  Check,
  CircleCheck,
  Clock3,
  Download,
  ExternalLink,
  Gauge,
  GitBranch,
  Link,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import { FlowDiagram, PlatformVisual } from "@/components/diagram";
import { Header } from "@/components/header";
import { CapabilityIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data/profile";

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </Reveal>
  );
}

function JsonLd() {
  const sameAs = profile.linkedInUrl ? [profile.linkedInUrl] : [];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: profile.canonicalUrl,
    sameAs,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
    },
    knowsAbout: [...profile.skills],
  };
  const service = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${profile.name} — Azure Engineering`,
    url: profile.canonicalUrl,
    areaServed: ["United Kingdom", "European Union", "United States"],
    serviceType: [...profile.engagementAreas],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
    </>
  );
}

export default function Home() {
  const hasDirectContact = Boolean(profile.email || profile.phone || profile.linkedInUrl);

  return (
    <>
      <JsonLd />
      <Header />
      <main id="top">
        <section className="hero section-shell">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-copy">
              <Reveal>
                <div className="availability-pill">
                  <span />
                  {profile.availabilityStatus}
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="eyebrow">Senior Azure Cloud, DevOps & Reliability Engineer</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1>
                  I build secure, automated and{" "}
                  <span>reliable Azure platforms.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="hero-intro">{profile.intro}</p>
              </Reveal>
              <Reveal className="hero-actions" delay={0.2}>
                <a className="button" href="#projects">
                  View my work <ArrowRight />
                </a>
                <a className="button button-secondary" href="#contact">
                  Discuss a contract
                </a>
              </Reveal>
              <Reveal className="hero-links" delay={0.25}>
                {profile.cvPath && (
                  <a href={profile.cvPath} download>
                    <Download /> Download CV
                  </a>
                )}
                {profile.linkedInUrl && (
                  <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                    <Link /> LinkedIn
                  </a>
                )}
                {profile.email && (
                  <a href={`mailto:${profile.email}`}>
                    <Mail /> Email
                  </a>
                )}
              </Reveal>
            </div>
            <Reveal className="hero-visual" delay={0.18}>
              <PlatformVisual />
            </Reveal>
          </div>
          <Reveal className="availability-grid" delay={0.3}>
            {profile.availability.map((item) => (
              <span key={item}>
                <CircleCheck /> {item}
              </span>
            ))}
          </Reveal>
          <a className="scroll-cue" href="#profile" aria-label="Scroll to profile">
            <ArrowDown />
          </a>
        </section>

        <section className="section section-shell" id="profile">
          <div className="profile-layout">
            <SectionHeading
              eyebrow="Profile"
              title="Engineering cloud platforms that teams can operate confidently."
            />
            <Reveal className="profile-copy">
              {profile.profilePhoto && (
                <Image
                  className="profile-photo"
                  src={profile.profilePhoto}
                  alt={`Portrait of ${profile.name}`}
                  width={720}
                  height={480}
                  sizes="(max-width: 800px) 100vw, 42vw"
                />
              )}
              {profile.profileCopy.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="profile-meta">
                <span><MapPin /> {profile.location}</span>
                <span><Clock3 /> Contract engagements</span>
              </div>
            </Reveal>
          </div>
          <Reveal className="skills-strip">
            {profile.skills.map((skill) => <span key={skill}>{skill}</span>)}
          </Reveal>
        </section>

        <section className="section section-shell" id="azure">
          <SectionHeading
            eyebrow="Azure capability"
            title="What I can do in Azure."
            copy="From landing zones to live service reliability, I work across the platform lifecycle and leave teams with systems they can understand and operate."
          />
          <div className="capability-grid">
            {profile.capabilities.map((capability, index) => (
              <Reveal className="capability-card" delay={(index % 3) * 0.06} key={capability.title}>
                <div className="card-topline">
                  <div className="icon-box"><CapabilityIcon index={index} /></div>
                  <span>{capability.number}</span>
                </div>
                <h3>{capability.title}</h3>
                <p className="capability-description">{capability.description}</p>
                <ul>
                  {capability.capabilities.map((item) => (
                    <li key={item}><Check /> {item}</li>
                  ))}
                </ul>
                {"note" in capability && <p className="card-note">{capability.note}</p>}
                <div className="use-case">
                  <span>Sample use case</span>
                  <p>{capability.useCase}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section section-shell projects-section" id="projects">
          <SectionHeading
            eyebrow="Selected projects"
            title="Practical engineering with visible operational outcomes."
            copy="Two examples of solving delivery bottlenecks across data integration and developer experience."
          />
          <div className="projects-list">
            {profile.projects.map((project) => (
              <article className="project" key={project.title}>
                <Reveal className="project-header">
                  <div>
                    <p className="project-number">Case study {project.number}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-type">{project.type}</span>
                </Reveal>
                <div className="project-grid">
                  <Reveal className="project-story">
                    <div>
                      <h4>Challenge</h4>
                      <p>{project.challenge}</p>
                    </div>
                    <div>
                      <h4>Solution</h4>
                      <ul className="solution-list">
                        {project.solution.map((item) => (
                          <li key={item}><Check /> {item}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                  <Reveal className="project-outcome" delay={0.08}>
                    <p className="eyebrow">{project.outcomeLabel}</p>
                    <strong>{project.outcome}</strong>
                    <p>{project.outcomeNote}</p>
                  </Reveal>
                </div>
                <Reveal className="project-diagram" delay={0.1}>
                  <div className="diagram-label">
                    <span>Solution flow</span>
                    <span>01 — {String(project.diagram.length).padStart(2, "0")}</span>
                  </div>
                  <FlowDiagram nodes={project.diagram} label={`${project.title} architecture`} compact />
                </Reveal>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-shell" id="architecture">
          <SectionHeading
            eyebrow="Architecture"
            title="Designed as systems, not isolated resources."
            copy="Responsive reference architectures showing the identity, delivery and observability paths that make cloud platforms operable."
          />
          <div className="architecture-list">
            {profile.architecture.map((item, index) => (
              <Reveal className="architecture-card" key={item.title}>
                <div className="architecture-copy">
                  <span className="architecture-index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.services.length > 0 && (
                    <div className="supporting-services">
                      <span>Supporting services</span>
                      <div>
                        {item.services.map((service) => <em key={service}>{service}</em>)}
                      </div>
                    </div>
                  )}
                </div>
                <div className="architecture-flow">
                  <FlowDiagram nodes={item.nodes} label={item.title} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section section-shell" id="reliability">
          <SectionHeading
            eyebrow="Reliability"
            title="Reliability designed into the platform."
            copy="Reliability is a set of explicit engineering decisions: what matters to users, how it is measured and how the service recovers."
          />
          <div className="reliability-layout">
            <div className="principles-grid">
              {profile.reliabilityPrinciples.map(([title, copy], index) => (
                <Reveal className="principle" delay={(index % 2) * 0.06} key={title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="metrics-panel" delay={0.08}>
              <div className="metrics-heading">
                <div>
                  <p className="eyebrow">Illustrative framework</p>
                  <h3>Service reliability</h3>
                </div>
                <Gauge />
              </div>
              <div className="slo-gauge">
                <span>99.9%</span>
                <small>Availability objective</small>
              </div>
              <div className="metric-list">
                {profile.reliabilityMetrics.map(([label, value]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
              <p className="panel-disclaimer">
                Example reliability framework only — not actual production performance.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section section-shell ai-section">
          <SectionHeading
            eyebrow="AI-assisted engineering"
            title="Faster delivery, with engineering judgement retained."
            copy="I use GitHub Copilot, Claude and Gemini to accelerate investigation, implementation, testing and documentation. Architecture decisions, security controls and production validation remain human-owned."
          />
          <div className="ai-stages">
            {profile.aiStages.map(([title, copy], index) => (
              <Reveal className="ai-stage" delay={index * 0.05} key={title}>
                <div className="stage-number">{String(index + 1).padStart(2, "0")}</div>
                <h3>{title}</h3>
                <p>{copy}</p>
                {index < profile.aiStages.length - 1 && <ArrowRight aria-hidden="true" />}
              </Reveal>
            ))}
          </div>
          <Reveal className="human-owned">
            <ShieldCheck />
            <p><strong>Human-owned:</strong> architecture, security, validation and production accountability.</p>
          </Reveal>
        </section>

        <section className="section section-shell work-section">
          <SectionHeading
            eyebrow="How I work"
            title="Clear engagement terms. Flexible delivery."
            copy="Available for focused contract work across platform build, migration, DevOps and reliability."
          />
          <div className="work-layout">
            <Reveal className="work-details">
              {profile.workingDetails.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <p>{value}</p>
                </div>
              ))}
            </Reveal>
            <Reveal className="engagement-card" delay={0.08}>
              <p className="eyebrow">Engagement areas</p>
              <h3>Where I add value</h3>
              <ul>
                {profile.engagementAreas.map((area) => (
                  <li key={area}><ArrowRight /> {area}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="contact section-shell" id="contact">
          <Reveal className="contact-card">
            <div>
              <p className="eyebrow">Available for contract work</p>
              <h2>Need an Azure engineer who can own delivery?</h2>
              <p>
                I am available for Azure platform, migration, DevOps, data engineering and
                reliability-focused contract opportunities.
              </p>
            </div>
            <div className="contact-actions">
              {profile.email && (
                <a className="button" href={`mailto:${profile.email}`}>
                  <Mail /> Email Hitesh
                </a>
              )}
              {profile.phone && (
                <a className="button button-secondary" href={`tel:${profile.phone}`}>
                  Call {profile.phone}
                </a>
              )}
              {profile.linkedInUrl && (
                <a className="button button-secondary" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                  <Link /> LinkedIn <ExternalLink />
                </a>
              )}
              {!hasDirectContact && (
                <a className="button" href="#top">
                  Review my profile <ArrowRight />
                </a>
              )}
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="section-shell footer-inner">
          <div>
            <a className="brand" href="#top">
              <span className="brand-mark">HK</span>
              <span className="brand-name">Hitesh K.</span>
            </a>
            <p>Senior Azure Cloud, DevOps & Reliability Engineer.</p>
          </div>
          <div className="footer-links">
            {profile.linkedInUrl && <a href={profile.linkedInUrl}><Link /> LinkedIn</a>}
            {profile.email && <a href={`mailto:${profile.email}`}><Mail /> Email</a>}
            <a href="#projects"><GitBranch /> Selected work</a>
          </div>
          <p className="copyright">© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </footer>
    </>
  );
}
