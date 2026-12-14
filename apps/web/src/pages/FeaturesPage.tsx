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
  BookOpenIcon,
  DownloadIcon,
  InfoIcon,
  LayersIcon,
  MonitorIcon,
  SlidersIcon,
  ZapIcon,
} from '../components/Icons';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLocale } from '../i18n/LocaleContext';
import { useRouter } from '../router/RouterContext';

const CONCEPT_ICONS = [LayersIcon, ZapIcon, SlidersIcon, MonitorIcon] as const;

export function FeaturesPage() {
  const { dictionary } = useLocale();
  const { navigate } = useRouter();
  const { features, meta } = dictionary.web;

  useDocumentMeta(meta.features);

  return (
    <div className="web-page">
      {/* Page Introduction */}
      <section className="web-section web-page-header">
        <div className="web-container web-page-header__inner">
          <h1 className="st-text-display web-page-header__title">
            {features.heading}
          </h1>
          <p className="st-text-body web-page-header__intro">
            {features.intro}
          </p>

          <Card variant="subtle" padding="md" className="web-notice-card">
            <div className="web-notice-card__row">
              <Icon size="md" tone="warning">
                <InfoIcon />
              </Icon>
              <div className="web-notice-card__content">
                <Badge variant="warning">{features.noticeBadge}</Badge>
                <p className="st-text-small web-notice-card__text">
                  {features.noticeText}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <div className="web-container">
        <Divider />
      </div>

      {/* Core Concept Cards */}
      <section className="web-section">
        <div className="web-container">
          <div className="web-section__header">
            <h2 className="st-text-h1 web-section__heading">
              {features.coreHeading}
            </h2>
          </div>

          <div className="web-grid web-grid--2">
            {features.coreConcepts.map((concept, index) => {
              const IconGlyph = CONCEPT_ICONS[index] ?? LayersIcon;
              const badgeVariant =
                concept.id === 'obs-compatibility'
                  ? 'warning'
                  : concept.id === 'lightweight-application'
                    ? 'secondary'
                    : 'primary';

              return (
                <Card key={concept.id} padding="lg">
                  <CardHeader>
                    <div className="web-feature-card__title-group">
                      <div className="web-icon-box">
                        <Icon size="md" tone="accent">
                          <IconGlyph />
                        </Icon>
                      </div>
                      <h3 className="st-text-h3 web-card-title">
                        {concept.title}
                      </h3>
                    </div>
                    <Badge variant={badgeVariant}>{concept.badge}</Badge>
                  </CardHeader>

                  <CardBody>
                    <p className="st-text-body web-card-text">
                      {concept.summary}
                    </p>
                    <ul className="web-bullet-list">
                      {concept.details.map((detail) => (
                        <li key={detail} className="st-text-small">
                          {detail}
                        </li>
                      ))}
                    </ul>
                    {concept.note ? (
                      <p className="web-concept-note st-text-small">
                        {concept.note}
                      </p>
                    ) : null}
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Foundation Already in Place */}
      <section className="web-section web-section--subtle">
        <div className="web-container">
          <div className="web-section__header">
            <h2 className="st-text-h2 web-section__heading">
              {features.foundationHeading}
            </h2>
            <p className="web-section__subheading st-text-body">
              {features.foundationIntro}
            </p>
          </div>

          <div className="web-grid web-grid--3">
            {features.foundationItems.map((item) => (
              <Card key={item.title} padding="lg">
                <CardHeader>
                  <h3 className="st-text-h3 web-card-title">{item.title}</h3>
                  <Badge variant="success">{item.status}</Badge>
                </CardHeader>
                <CardBody>
                  <p className="st-text-body web-card-text">
                    {item.description}
                  </p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Download Call-to-Action */}
      <section className="web-section web-section--cta">
        <div className="web-container">
          <Card variant="subtle" padding="lg" className="web-cta-card">
            <div className="web-cta-card__copy">
              <h2 className="st-text-h2 web-section__heading">
                {features.ctaHeading}
              </h2>
              <p className="web-card-text st-text-body">
                {features.ctaDescription}
              </p>
            </div>
            <div className="web-actions">
              <Button
                variant="primary"
                onClick={() => navigate('/download')}
                leftIcon={
                  <Icon size="sm">
                    <DownloadIcon />
                  </Icon>
                }
              >
                {features.ctaPrimary}
              </Button>
              <Button
                variant="secondary"
                onClick={() => navigate('/docs')}
                leftIcon={
                  <Icon size="sm">
                    <BookOpenIcon />
                  </Icon>
                }
              >
                {features.ctaSecondary}
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
