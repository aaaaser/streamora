import { useEffect, useState } from 'react';
import { GITHUB_RELEASES_URL } from '@streamora/shared';
import {
  Badge,
  Card,
  CardBody,
  Divider,
  Icon,
  Select,
  cn,
  type SelectOption,
} from '@streamora/ui';
import { ExternalLinkIcon, InfoIcon } from '../components/Icons';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLocale } from '../i18n/LocaleContext';
import { useRouter } from '../router/RouterContext';

interface DocSectionNav {
  readonly id: string;
  readonly label: string;
}

export function DocsPage() {
  const { dictionary } = useLocale();
  const { hash, navigate } = useRouter();
  const { docs, meta } = dictionary.web;
  const { sections } = docs;

  useDocumentMeta(meta.docs);

  const sectionList: readonly DocSectionNav[] = [
    { id: 'introduction', label: sections.introduction.navLabel },
    { id: 'what-is-streamora', label: sections.whatIsStreamora.navLabel },
    { id: 'system-requirements', label: sections.systemRequirements.navLabel },
    { id: 'installation-guide', label: sections.installationGuide.navLabel },
    { id: 'getting-started', label: sections.gettingStarted.navLabel },
    { id: 'faq', label: sections.faq.navLabel },
  ];

  const [activeSectionId, setActiveSectionId] = useState<string>(() => {
    const initialHash = hash.replace(/^#/, '');
    return sectionList.some((item) => item.id === initialHash)
      ? initialHash
      : 'introduction';
  });

  useEffect(() => {
    const cleanHash = hash.replace(/^#/, '');
    if (cleanHash && sectionList.some((item) => item.id === cleanHash)) {
      setActiveSectionId(cleanHash);
    }
  }, [hash]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      },
    );

    const ids = [
      'introduction',
      'what-is-streamora',
      'system-requirements',
      'installation-guide',
      'getting-started',
      'faq',
    ];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const mobileOptions: readonly SelectOption[] = sectionList.map((item) => ({
    value: item.id,
    label: item.label,
  }));

  const handleSelectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    navigate(`/docs#${sectionId}`);
  };

  return (
    <div className="web-page">
      <section className="web-section web-page-header">
        <div className="web-container web-page-header__inner">
          <h1 className="st-text-display web-page-header__title">
            {docs.heading}
          </h1>
          <p className="st-text-body web-page-header__intro">{docs.intro}</p>
        </div>
      </section>

      <div className="web-container">
        <Divider />
      </div>

      <section className="web-section">
        <div className="web-container web-docs-layout">
          {/* Mobile Section Navigation */}
          <div className="web-docs-mobile-nav">
            <Select
              label={docs.mobileSectionLabel}
              options={mobileOptions}
              value={activeSectionId}
              onChange={(event) => handleSelectSection(event.target.value)}
              fullWidth
            />
          </div>

          {/* Desktop Left Sidebar */}
          <aside className="web-docs-sidebar" aria-label={docs.sidebarTitle}>
            <p className="web-docs-nav-heading st-text-label">
              {docs.sidebarTitle}
            </p>
            <nav className="web-docs-nav-list">
              {sectionList.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleSelectSection(item.id);
                  }}
                  aria-current={activeSectionId === item.id ? 'location' : undefined}
                  className={cn(
                    'web-docs-nav-link',
                    activeSectionId === item.id && 'web-docs-nav-link--active',
                  )}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Documentation Content */}
          <article className="web-docs-article">
            <Card variant="subtle" padding="md" className="web-notice-card">
              <div className="web-notice-card__row">
                <Icon size="md" tone="warning">
                  <InfoIcon />
                </Icon>
                <div className="web-notice-card__content">
                  <Badge variant="warning">{docs.preliminaryBadge}</Badge>
                  <p className="st-text-small web-notice-card__text">
                    {docs.preliminaryNotice}
                  </p>
                </div>
              </div>
            </Card>

            {/* 1. Introduction */}
            <section id="introduction" className="web-doc-section">
              <h2 className="st-text-h2 web-doc-section__title">
                {sections.introduction.title}
              </h2>
              {sections.introduction.paragraphs.map((paragraph) => (
                <p key={paragraph} className="st-text-body web-doc-paragraph">
                  {paragraph}
                </p>
              ))}
            </section>

            <Divider />

            {/* 2. What is Streamora? */}
            <section id="what-is-streamora" className="web-doc-section">
              <h2 className="st-text-h2 web-doc-section__title">
                {sections.whatIsStreamora.title}
              </h2>
              {sections.whatIsStreamora.paragraphs.map((paragraph) => (
                <p key={paragraph} className="st-text-body web-doc-paragraph">
                  {paragraph}
                </p>
              ))}
              <h3 className="st-text-h3 web-doc-section__subtitle">
                {sections.whatIsStreamora.principlesTitle}
              </h3>
              <ul className="web-bullet-list">
                {sections.whatIsStreamora.principles.map((principle) => (
                  <li key={principle} className="st-text-body">
                    {principle}
                  </li>
                ))}
              </ul>
            </section>

            <Divider />

            {/* 3. System Requirements */}
            <section id="system-requirements" className="web-doc-section">
              <div className="web-doc-section__head">
                <h2 className="st-text-h2 web-doc-section__title">
                  {sections.systemRequirements.title}
                </h2>
                <Badge variant="warning">{docs.preliminaryBadge}</Badge>
              </div>
              <p className="st-text-small web-doc-status-note">
                {sections.systemRequirements.statusNote}
              </p>
              <p className="st-text-body web-doc-paragraph">
                {sections.systemRequirements.intro}
              </p>
              <Card padding="md">
                <CardBody>
                  <dl className="web-spec-list">
                    {sections.systemRequirements.items.map((item) => (
                      <div key={item.label} className="web-spec-list__row">
                        <dt className="st-text-label web-spec-list__term">
                          {item.label}
                        </dt>
                        <dd className="st-text-body web-spec-list__value">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardBody>
              </Card>
              <p className="st-text-small web-doc-caveat">
                {sections.systemRequirements.caveat}
              </p>
            </section>

            <Divider />

            {/* 4. Installation Guide */}
            <section id="installation-guide" className="web-doc-section">
              <div className="web-doc-section__head">
                <h2 className="st-text-h2 web-doc-section__title">
                  {sections.installationGuide.title}
                </h2>
                <Badge variant="warning">{docs.preliminaryBadge}</Badge>
              </div>
              <p className="st-text-small web-doc-status-note">
                {sections.installationGuide.statusNote}
              </p>
              <p className="st-text-body web-doc-paragraph">
                {sections.installationGuide.intro}
              </p>
              <ol className="web-ordered-list">
                {sections.installationGuide.steps.map((step) => (
                  <li key={step} className="st-text-body">
                    {step}
                  </li>
                ))}
              </ol>
              <p className="web-doc-paragraph">
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-inline-link st-text-button"
                >
                  <span>{sections.installationGuide.releasesLinkLabel}</span>
                  <Icon size="xs">
                    <ExternalLinkIcon />
                  </Icon>
                </a>
              </p>
            </section>

            <Divider />

            {/* 5. Getting Started */}
            <section id="getting-started" className="web-doc-section">
              <div className="web-doc-section__head">
                <h2 className="st-text-h2 web-doc-section__title">
                  {sections.gettingStarted.title}
                </h2>
                <Badge variant="warning">{docs.preliminaryBadge}</Badge>
              </div>
              <p className="st-text-small web-doc-status-note">
                {sections.gettingStarted.statusNote}
              </p>
              <p className="st-text-body web-doc-paragraph">
                {sections.gettingStarted.intro}
              </p>
              <ol className="web-ordered-list">
                {sections.gettingStarted.steps.map((step) => (
                  <li key={step} className="st-text-body">
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            <Divider />

            {/* 6. FAQ */}
            <section id="faq" className="web-doc-section">
              <h2 className="st-text-h2 web-doc-section__title">
                {sections.faq.title}
              </h2>
              <div className="web-faq-list">
                {sections.faq.items.map((item) => (
                  <Card key={item.question} padding="md">
                    <CardBody>
                      <h3 className="st-text-h3 web-card-title">
                        {item.question}
                      </h3>
                      <p className="st-text-body web-card-text">
                        {item.answer}
                      </p>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </section>
          </article>

          {/* Desktop Right Table of Contents */}
          <aside className="web-docs-toc" aria-label={docs.tocTitle}>
            <p className="web-docs-nav-heading st-text-label">
              {docs.tocTitle}
            </p>
            <nav className="web-docs-toc-list">
              {sectionList.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleSelectSection(item.id);
                  }}
                  className={cn(
                    'web-docs-toc-link st-text-small',
                    activeSectionId === item.id && 'web-docs-toc-link--active',
                  )}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      </section>
    </div>
  );
}
