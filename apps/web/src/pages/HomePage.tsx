import { GITHUB_REPO_URL } from '@streamora/shared';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Icon,
} from '@streamora/ui';
import {
  ArrowRightIcon,
  DownloadIcon,
  ExternalLinkIcon,
  LayersIcon,
  MonitorIcon,
  SlidersIcon,
  ZapIcon,
} from '../components/Icons';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLocale } from '../i18n/LocaleContext';
import { Link } from '../router/Link';
import { useRouter } from '../router/RouterContext';

const BENEFIT_ICONS = [ZapIcon, SlidersIcon, MonitorIcon] as const;

export function HomePage() {
  const { dictionary } = useLocale();
  const { navigate } = useRouter();
  const { home, meta } = dictionary.web;

  useDocumentMeta(meta.home);

  return (
    <div className="web-page">
      {/* Hero Section */}
      <section className="web-section web-hero">
        <div className="web-container web-hero__grid">
          <div className="web-hero__content">
            <p className="web-eyebrow st-text-small">{home.eyebrow}</p>
            <h1 className="web-hero__title st-text-display">{home.title}</h1>
            <p className="web-hero__description st-text-body">
              {home.description}
            </p>

            <div className="web-actions">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/download')}
                leftIcon={
                  <Icon size="sm">
                    <DownloadIcon />
                  </Icon>
                }
              >
                {home.primaryCta}
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/features')}
                rightIcon={
                  <Icon size="sm">
                    <ArrowRightIcon />
                  </Icon>
                }
              >
                {home.secondaryCta}
              </Button>
            </div>

            <p className="web-hero__meta st-text-small">
              {home.compatibilityNote}
            </p>
          </div>

          <figure className="web-hero__visual">
            <Card padding="md" className="web-preview-card">
              <div className="web-preview-card__bar">
                <span className="web-preview-card__title st-text-label">
                  {home.previewTitle}
                </span>
                <Icon size="sm" tone="accent">
                  <LayersIcon />
                </Icon>
              </div>

              <div className="web-preview-diagram" aria-hidden="true">
                <div className="web-preview-diagram__canvas">
                  <div className="web-preview-diagram__badge-label st-text-small">
                    {home.previewLabelCanvas}
                  </div>
                  <div className="web-preview-diagram__overlay-bar">
                    <span className="web-preview-diagram__bar-accent" />
                    <span className="web-preview-diagram__bar-line" />
                  </div>
                </div>

                <div className="web-preview-diagram__panel">
                  <div className="web-preview-diagram__panel-group">
                    <span className="web-preview-diagram__panel-label st-text-small">
                      {home.previewLabelControls}
                    </span>
                    <div className="web-preview-diagram__row">
                      <span className="web-preview-diagram__skeleton web-preview-diagram__skeleton--wide" />
                      <span className="web-preview-diagram__switch web-preview-diagram__switch--on" />
                    </div>
                    <div className="web-preview-diagram__row">
                      <span className="web-preview-diagram__skeleton web-preview-diagram__skeleton--mid" />
                      <span className="web-preview-diagram__switch" />
                    </div>
                  </div>
                  <Divider />
                  <div className="web-preview-diagram__panel-group">
                    <span className="web-preview-diagram__panel-label st-text-small">
                      {home.previewLabelTheme}
                    </span>
                    <div className="web-preview-diagram__swatches">
                      <span className="web-preview-diagram__swatch web-preview-diagram__swatch--primary" />
                      <span className="web-preview-diagram__swatch web-preview-diagram__swatch--secondary" />
                      <span className="web-preview-diagram__swatch web-preview-diagram__swatch--surface" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            <figcaption className="web-hero__caption st-text-small">
              {home.previewCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="web-container">
        <Divider />
      </div>

      {/* Product Introduction */}
      <section className="web-section">
        <div className="web-container web-intro">
          <h2 className="st-text-h1 web-section__heading">
            {home.introHeading}
          </h2>
          <p className="web-intro__body st-text-body">{home.introBody}</p>
          <p className="web-intro__disclaimer st-text-small">
            {home.introDisclaimer}
          </p>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="web-section web-section--subtle">
        <div className="web-container">
          <div className="web-section__header">
            <h2 className="st-text-h1 web-section__heading">
              {home.benefitsHeading}
            </h2>
            <p className="web-section__subheading st-text-body">
              {home.benefitsSubheading}
            </p>
          </div>

          <div className="web-grid web-grid--3">
            {home.benefits.map((benefit, index) => {
              const IconGlyph = BENEFIT_ICONS[index] ?? LayersIcon;
              return (
                <Card key={benefit.title} padding="lg">
                  <CardBody>
                    <div className="web-icon-box">
                      <Icon size="md" tone="accent">
                        <IconGlyph />
                      </Icon>
                    </div>
                    <h3 className="st-text-h3 web-card-title">
                      {benefit.title}
                    </h3>
                    <p className="web-card-text st-text-body">
                      {benefit.description}
                    </p>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="web-section">
        <div className="web-container">
          <div className="web-section__header web-section__header--split">
            <div>
              <h2 className="st-text-h1 web-section__heading">
                {home.highlightsHeading}
              </h2>
              <p className="web-section__subheading st-text-body">
                {home.highlightsSubheading}
              </p>
            </div>
            <Link to="/features" className="web-inline-link st-text-button">
              <span>{home.highlightsLink}</span>
              <Icon size="sm">
                <ArrowRightIcon />
              </Icon>
            </Link>
          </div>

          <div className="web-grid web-grid--2">
            {home.highlights.map((item, index) => (
              <Card key={item.title} padding="lg">
                <CardHeader>
                  <h3 className="st-text-h3 web-card-title">{item.title}</h3>
                  <Badge variant={index === 1 ? 'secondary' : 'neutral'}>
                    {item.status}
                  </Badge>
                </CardHeader>
                <CardBody>
                  <p className="web-card-text st-text-body">
                    {item.description}
                  </p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="web-container">
        <Divider />
      </div>

      {/* How It Works */}
      <section className="web-section">
        <div className="web-container">
          <div className="web-section__header">
            <h2 className="st-text-h1 web-section__heading">
              {home.howItWorksHeading}
            </h2>
            <p className="web-section__subheading st-text-body">
              {home.howItWorksSubheading}
            </p>
          </div>

          <ol className="web-steps">
            {home.steps.map((step) => (
              <li key={step.number} className="web-step">
                <span className="web-step__number">{step.number}</span>
                <div className="web-step__content">
                  <h3 className="st-text-h3 web-card-title">{step.title}</h3>
                  <p className="web-card-text st-text-body">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Download Call-to-Action */}
      <section className="web-section web-section--cta">
        <div className="web-container">
          <Card variant="subtle" padding="lg" className="web-cta-card">
            <div className="web-cta-card__copy">
              <h2 className="st-text-h2 web-section__heading">
                {home.ctaHeading}
              </h2>
              <p className="web-card-text st-text-body">
                {home.ctaDescription}
              </p>
            </div>
            <div className="web-actions">
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate('/download')}
                leftIcon={
                  <Icon size="sm">
                    <DownloadIcon />
                  </Icon>
                }
              >
                {home.ctaPrimary}
              </Button>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="st-button st-button--secondary st-button--md web-link-button"
              >
                <span>{home.ctaSecondary}</span>
                <Icon size="sm">
                  <ExternalLinkIcon />
                </Icon>
              </a>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
