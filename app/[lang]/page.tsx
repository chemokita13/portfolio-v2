import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { projectUrls } from "@/lib/projects";
import { R2UploadDiagram } from "@/components/r2-upload-diagram";
import { BeRealArchitectureDiagram } from "@/components/bereal-architecture-diagram";
import { ProjectPreview } from "@/components/project-preview";
import { LanguageHint } from "@/components/language-hint";
import { ContactForm } from "@/components/contact-form";
import { ExperienceMedia } from "@/components/experience-media";
import { TechMarquee } from "@/components/tech-marquee";
import { EmailIcon, GithubIcon, LinkedInIcon } from "@/components/social-icons";
import { EditorialMargin } from "@/components/editorial-margin";
import { RevealArticle, RevealSection } from "@/components/scroll-reveal";
import { TrackedLink } from "@/components/tracked-link";

function renderHighlights(text: string, phrases: readonly string[]) {
  if (!phrases.length) return text;

  const alternatives = [...phrases]
    .sort((left, right) => right.length - left.length)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const highlighted = new Set(phrases.map((phrase) => phrase.toLowerCase()));

  return text
    .split(new RegExp(`(${alternatives.join("|")})`, "gi"))
    .map((part, index) =>
      highlighted.has(part.toLowerCase()) ? (
        <strong key={`${index}-${part}`}>{part}</strong>
      ) : (
        part
      ),
    );
}

export default async function LocaleHome({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <main id="content" className="page-frame home">
      <section className="hero" id="top" aria-label={site.name}>
        <div className="hero-copy">
          <div className="hero-eyebrow-row">
            <p className="meta hero-eyebrow">
              <span>{dict.hero.eyebrow}</span>
            </p>
            <LanguageHint
              locale={lang}
              text={dict.hero.languageHint}
              label={dict.a11y.languageHint}
            />
          </div>

          <p className="hero-status" role="status">
            <span className="hero-status-dot" aria-hidden="true" />
            <span className="hero-status-text">
              <span className="hero-status-full">
                {renderHighlights(dict.hero.status, dict.hero.statusHighlights)}
              </span>
              <span className="hero-status-compact">
                {renderHighlights(
                  dict.hero.statusCompact,
                  dict.hero.statusHighlights,
                )}
              </span>
              <span className="hero-status-separator" aria-hidden="true">
                {dict.hero.statusSeparator}
              </span>
              <span className="hero-status-detail">{dict.hero.statusDetail}</span>
            </span>
          </p>

          <h1 className="hero-title">{site.name}</h1>

          <p className="hero-positioning">{dict.hero.positioning}</p>

          <p className="hero-lead">
            <span className="hero-role">{dict.hero.role} </span>
            {dict.hero.intro}
          </p>

          <ul className="hero-snapshot" aria-label={dict.hero.snapshotLabel}>
            {dict.hero.snapshot.map((metric) => (
              <li key={metric.label} className="hero-snapshot-item">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </li>
            ))}
          </ul>
          <p className="meta hero-snapshot-stack">
            <span className="hero-snapshot-stack-label">
              {dict.hero.snapshotStackLabel}
            </span>
            <span>{dict.hero.snapshotStack}</span>
          </p>

          <div className="hero-actions">
            <a className="btn-primary" href={`/${lang}#contact`}>
              {dict.hero.ctaContact}
            </a>
            <TrackedLink
              className="btn-secondary"
              href="/cv.pdf"
              download
              analyticsEvent="cv_download"
            >
              {dict.hero.ctaCv}
              <span className="btn-arrow" aria-hidden="true">{dict.hero.downloadIcon}</span>
            </TrackedLink>
          </div>

          <div className="hero-links">
            <TrackedLink
              className="hero-link"
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              analyticsEvent="social_click"
              analyticsData={{ network: "github" }}
            >
              <GithubIcon className="social-icon" />
              {dict.hero.ctaGithub}
              <span className="btn-arrow" aria-hidden="true">{dict.hero.externalIcon}</span>
            </TrackedLink>
            <TrackedLink
              className="hero-link"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              analyticsEvent="social_click"
              analyticsData={{ network: "linkedin" }}
            >
              <LinkedInIcon className="social-icon" />
              {dict.hero.ctaLinkedin}
              <span className="btn-arrow" aria-hidden="true">{dict.hero.externalIcon}</span>
            </TrackedLink>
          </div>
        </div>

        <figure className="hero-portrait">
          <div className="hero-portrait-frame">
            <Image
              src="/avatar.jpg"
              alt={dict.a11y.portraitAlt}
              width={400}
              height={400}
              priority
              sizes="(max-width: 720px) 72vw, (max-width: 1100px) 32vw, 360px"
              className="hero-portrait-img"
            />
          </div>
          <figcaption className="meta hero-portrait-caption">
            {dict.hero.portraitCaption}
          </figcaption>
        </figure>

        <div className="hero-scroll">
          <a
            className="meta hero-scroll-link"
            href={`/${lang}#about`}
            aria-label={dict.a11y.scrollToAbout}
          >
            <span className="hero-scroll-line" aria-hidden="true" />
            {dict.hero.scrollLabel}
            <span className="hero-scroll-arrow" aria-hidden="true">
              {dict.hero.scrollIcon}
            </span>
          </a>
        </div>
      </section>

      <TechMarquee label={dict.marquee.label} skills={dict.marquee.skills} />

      <hr className="rule" />

      <RevealSection className="section about" id="about" aria-labelledby="about-title">
        <div className="section-head">
          <p className="meta section-index">{dict.sectionIndex.about}</p>
          <p className="meta section-label">{dict.about.label}</p>
        </div>
        <div className="section-body">
          <div className="section-heading">
            <p className="meta section-kicker">{dict.about.title}</p>
            <h2 className="section-title" id="about-title">
              {dict.about.heading}
            </h2>
          </div>
          <div className="about-text">
            {dict.about.body.map((paragraph, index) => (
              <p key={paragraph} className="body-text">
                {renderHighlights(
                  paragraph,
                  dict.about.bodyHighlights[index] ?? [],
                )}
              </p>
            ))}
          </div>
        </div>
      </RevealSection>

      <hr className="rule" />

      <RevealSection className="section experience" id="experience" aria-labelledby="experience-title">
        <div className="section-head">
          <p className="meta section-index">{dict.sectionIndex.experience}</p>
          <p className="meta section-label">{dict.experience.label}</p>
        </div>
        <div className="section-body">
          <div className="experience-intro">
            <div className="section-heading">
              <p className="meta section-kicker">{dict.experience.title}</p>
              <h2 className="section-title" id="experience-title">
                {dict.experience.heading}
              </h2>
            </div>
            <p className="body-text muted">{dict.experience.note}</p>
          </div>

          <div className="cases">
            {dict.experience.items.map((item, index) => (
              <RevealArticle key={item.id} className="case">
                <div className="case-top">
                  <div className="case-meta">
                    <p className="meta case-period">{item.period}</p>
                    <p className="meta case-kind">
                      {item.kind} · {item.location}
                    </p>
                  </div>
                  <div className="case-main">
                    <div className="case-heading">
                      <p className="case-company">
                        <span className="case-company-name">{item.company}</span>
                      </p>
                      <h3 className="case-role">{item.role}</h3>
                    </div>
                    <div className="case-results">
                      <ul
                        className="case-kpis"
                        aria-label={dict.experience.metricsLabel}
                      >
                        {item.kpis.map((kpi) => (
                          <li key={`${kpi.value}-${kpi.label}`} className="case-kpi">
                            <strong>{kpi.value}</strong>
                            <span>{kpi.label}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="case-wink">{item.wink}</p>
                    </div>
                    <p className="body-text case-outcome">
                      {renderHighlights(item.outcome, item.highlights.summary)}
                    </p>
                    <p className="body-text muted case-summary">
                      {renderHighlights(item.summary, item.highlights.summary)}
                    </p>

                    <ul className="case-points">
                      {item.points.map((point, pointIndex) => (
                        <li key={point} className="case-point">
                          <span className="case-point-marker" aria-hidden="true" />
                          <span className="case-point-body">
                            <span className="case-point-label">
                              {item.pointLabels[pointIndex]}
                            </span>
                            <span className="case-point-text">
                              {renderHighlights(
                                point,
                                item.highlights.points[pointIndex] ?? [],
                              )}
                              {dict.experience.marginNotes
                                .filter(
                                  (note) =>
                                    note.itemId === item.id &&
                                    note.pointIndex === pointIndex,
                                )
                                .map((note) => (
                                  <span
                                    key={note.itemId}
                                    className="experience-margin-note"
                                    aria-hidden="true"
                                  >
                                    {"// "}
                                    {note.text}
                                  </span>
                                ))}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>

                    <ul className="tag-list" aria-label={dict.a11y.stackList}>
                      {item.stack.map((tag) => (
                        <li key={tag} className="tag">
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {item.id === "academia" && item.diagram ? (
                      <details className="depth-disclosure">
                        <summary className="depth-summary">
                          <span>{dict.depth.architecture}</span>
                          <span className="meta depth-summary-meta">
                            {item.diagram.title}
                          </span>
                        </summary>
                        <R2UploadDiagram
                          diagram={item.diagram}
                          ariaLabel={dict.a11y.r2Diagram}
                        />
                      </details>
                    ) : null}
                  </div>
                </div>
                {item.id === "diveinside" ? (
                  <details className="depth-disclosure case-captures">
                    <summary className="depth-summary">
                      <span>{dict.depth.captures}</span>
                      <span className="meta depth-summary-meta">
                        {item.media.map((media) => media.caption).join(" · ")}
                      </span>
                    </summary>
                    <ExperienceMedia
                      items={item.media}
                      openImageLabel={dict.a11y.openImage}
                      closeImageLabel={dict.a11y.closeImage}
                    />
                  </details>
                ) : null}
                {index < dict.experience.items.length - 1 ? (
                  <hr className="rule case-divider" />
                ) : null}
              </RevealArticle>
            ))}
          </div>
        </div>
      </RevealSection>

      <hr className="rule" />

      <RevealSection className="section trajectory" id="trajectory" aria-labelledby="trajectory-title">
        <div className="section-head">
          <p className="meta section-index">{dict.sectionIndex.trajectory}</p>
          <p className="meta section-label">{dict.trajectory.label}</p>
        </div>
        <div className="section-body">
          <h2 className="section-title" id="trajectory-title">
            {dict.trajectory.heading}
          </h2>

          <div className="trajectory-grid">
            <div className="trajectory-block">
              <p className="meta trajectory-subhead">
                {dict.trajectory.educationTitle}
              </p>
              <article className="edu-card">
                <p className="meta edu-period">{dict.trajectory.education.period}</p>
                <h3 className="edu-degree">{dict.trajectory.education.degree}</h3>
                <p className="edu-school">{dict.trajectory.education.school}</p>
                <p className="body-text muted edu-detail">{dict.trajectory.education.detail}</p>
              </article>

              <div className="awards">
                <p className="meta trajectory-subhead">{dict.trajectory.awardsTitle}</p>
                <ul className="award-list">
                  {dict.trajectory.awards.map((award) => (
                    <li key={award.name} className="award-item">
                      <p className="award-name">{award.name}</p>
                      <p className="body-text muted award-detail">{award.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="trajectory-block">
              <p className="meta trajectory-subhead">{dict.trajectory.stackTitle}</p>
              <div className="stack-groups">
                {dict.trajectory.stackGroups.map((group) => (
                  <div key={group.label} className="stack-group">
                    <p className="meta stack-label">{group.label}</p>
                    <ul className="tag-list" aria-label={dict.a11y.stackList}>
                      {group.items.map((item) => (
                        <li key={item} className="tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <hr className="rule" />

      <RevealSection className="section projects-section" id="projects" aria-labelledby="projects-title">
        <div className="section-head">
          <p className="meta section-index">{dict.sectionIndex.projects}</p>
          <p className="meta section-label">{dict.nav.projects}</p>
        </div>
        <div className="section-body">
          <div className="projects-intro">
            <h2 className="section-title section-title-compact" id="projects-title">
              {dict.projects.title}
            </h2>
            <p className="body-text muted">{dict.projects.intro}</p>
          </div>

          <article className="opensource-feature" aria-labelledby="opensource-title">
            <div className="opensource-copy">
              <p className="meta project-kicker">{dict.projects.openSource.label}</p>
              <h3 className="opensource-title" id="opensource-title">
                {dict.projects.openSource.heading}
              </h3>
              <p className="opensource-subtitle">
                {dict.projects.openSource.title}
              </p>
              <p className="body-text opensource-summary">
                {dict.projects.openSource.summary}
              </p>
              <div className="opensource-status-row">
                <span className="opensource-status">
                  {dict.projects.openSource.status}
                </span>
                <span className="meta opensource-stars">
                  {dict.projects.openSource.stars}
                </span>
              </div>
              <p className="body-text muted opensource-note">
                {dict.projects.openSource.statusNote}
              </p>
              <ul className="tag-list" aria-label={dict.a11y.stackList}>
                {dict.projects.openSource.stack.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="project-links opensource-links">
                {dict.projects.openSource.links.map((link) => (
                  <a
                    key={link.id}
                    className="project-link"
                    href={projectUrls.openSource[link.id]}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {link.label}
                    <span className="project-link-arrow" aria-hidden="true">
                      {dict.hero.externalIcon}
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <details className="depth-disclosure opensource-disclosure">
              <summary className="depth-summary">
                <span>{dict.depth.architecture}</span>
              </summary>
              <BeRealArchitectureDiagram
                diagram={dict.projects.openSource.diagram}
              />
            </details>
          </article>

          <div className="personal-projects" aria-labelledby="personal-projects-title">
            <h3 className="personal-projects-title" id="personal-projects-title">
              {dict.projects.personalTitle}
            </h3>
            <div className="project-grid">
              {dict.projects.personal.map((project) => {
                const urls = projectUrls.personal[project.id];

                return (
                  <article
                    key={project.id}
                    className={`project-card project-card-${project.id}`}
                    aria-labelledby={`project-title-${project.id}`}
                  >
                    <ProjectPreview project={project} />
                    <div className="project-card-copy">
                      <h4 className="project-card-title" id={`project-title-${project.id}`}>
                        {project.title}
                      </h4>
                      <p className="body-text muted project-card-description">
                        {project.description}
                      </p>
                      <ul className="tag-list" aria-label={dict.a11y.stackList}>
                        {project.stack.map((tag) => (
                          <li key={tag} className="tag">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <div className="project-links">
                        {urls.repository ? (
                          <a
                            className="project-link"
                            href={urls.repository}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            {dict.projects.actions.repository}
                            <span className="project-link-arrow" aria-hidden="true">
                              {dict.hero.externalIcon}
                            </span>
                          </a>
                        ) : (
                          <span className="project-link-pending">
                            {dict.projects.actions.repositoryPending}
                          </span>
                        )}
                        {urls.demo && urls.demoAvailable !== false ? (
                          <a
                            className="project-link"
                            href={urls.demo}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            {dict.projects.actions.demo}
                            <span className="project-link-arrow" aria-hidden="true">
                              {dict.hero.externalIcon}
                            </span>
                          </a>
                        ) : null}
                      </div>
                      {urls.demo && urls.demoAvailable === false ? (
                        <p className="project-demo-note">
                          {dict.projects.actions.demoPending}
                        </p>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </RevealSection>

      <hr className="rule" />

      <RevealSection className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="section-head">
          <p className="meta section-index">{dict.sectionIndex.contact}</p>
          <p className="meta section-label">{dict.nav.contact}</p>
        </div>
        <div className="section-body contact-layout">
          <div className="contact-intro">
            <h2 className="section-title section-title-compact" id="contact-title">
              {dict.contact.title}
            </h2>
            <p className="body-text muted">{dict.contact.description}</p>
            <div className="contact-alternatives">
              <div className="contact-alternative">
                <p className="meta contact-alternative-label">
                  {dict.contact.emailAlternative}
                </p>
                <a className="contact-email" href={`mailto:${site.email}`}>
                  <EmailIcon className="social-icon" />
                  {site.email}
                </a>
              </div>
              <a className="project-link contact-cv-link" href="/cv.pdf" download>
                {dict.contact.cvLink}
                <span className="btn-arrow" aria-hidden="true">
                  {dict.hero.downloadIcon}
                </span>
              </a>
            </div>
          </div>
          <ContactForm locale={lang} copy={dict.contact} />
        </div>
      </RevealSection>
      <EditorialMargin />
    </main>
  );
}
