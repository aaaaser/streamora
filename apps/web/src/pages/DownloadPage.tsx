import { GITHUB_RELEASES_URL, GITHUB_REPO_URL } from '@streamora/shared';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Icon,
  Tooltip,
} from '@streamora/ui';
import {
  DownloadIcon,
  ExternalLinkIcon,
  InfoIcon,
  MonitorIcon,
} from '../components/Icons';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLocale } from '../i18n/LocaleContext';

export function DownloadPage() {
  const { dictionary } = useLocale();
  const { download, meta } = dictionary.web;

  useDocumentMeta(meta.download);

  return (
    <div className="web-page">
      {/* Header & Introduction */}
      <section className="web-section web-page-header">
        <div className="web-container web-page-header__inner">
          <h1 className="st-text-display web-page-header__title">
            {download.heading}
          </h1>
          <p className="st-text-body web-page-header__intro">
            {download.intro}
          </p>
        </div>
      </section>

      <div className="web-container">
        <Divider />
      </div>

      {/* Latest Version & Compatibility */}
      <section className="web-section">
        <div className="web-container web-download-grid">
          <Card padding="lg" className="web-download-primary">
            <CardHeader>
              <div className="web-feature-card__title-group">
                <div className="web-icon-box">
                  <Icon size="md" tone="accent">
                    <DownloadIcon />
                  </Icon>
                </div>
                <h2 className="st-text-h2 web-card-title">
                  {download.latestVersionTitle}
                </h2>
              </div>
              <Badge variant="warning">{download.statusBadge}</Badge>
            </CardHeader>

            <CardBody>
              <h3 className="st-text-h3 web-card-title">
                {download.comingSoonTitle}
              </h3>
              <p className="st-text-body web-card-text">
                {download.comingSoonDescription}
              </p>

              <div className="web-actions web-download-actions">
                <Tooltip content={download.installerTooltip} placement="top">
                  <Button
                    variant="primary"
                    size="lg"
                    disabled
                    leftIcon={
                      <Icon size="sm">
                        <DownloadIcon />
                      </Icon>
                    }
                  >
                    {download.installerButtonLabel}
                  </Button>
                </Tooltip>

                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="st-button st-button--secondary st-button--lg web-link-button"
                >
                  <span>{download.releasesButtonLabel}</span>
                  <Icon size="sm">
                    <ExternalLinkIcon />
                  </Icon>
                </a>
              </div>

              <div className="web-download-repo">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-inline-link st-text-small"
                >
                  <span>{download.repoLinkLabel}</span>
                  <Icon size="xs">
                    <ExternalLinkIcon />
                  </Icon>
                </a>
              </div>
            </CardBody>
          </Card>

          <Card variant="subtle" padding="lg">
            <CardHeader>
              <div className="web-feature-card__title-group">
                <Icon size="md" tone="accent">
                  <MonitorIcon />
                </Icon>
                <h2 className="st-text-h3 web-card-title">
                  {download.compatibilityTitle}
                </h2>
              </div>
            </CardHeader>
            <CardBody>
              <dl className="web-spec-list">
                {download.compatibilityItems.map((item) => (
                  <div key={item.label} className="web-spec-list__row">
                    <dt className="st-text-label web-spec-list__term">
                      {item.label}
                    </dt>
                    <dd className="st-text-small web-spec-list__value">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </CardBody>
          </Card>
        </div>
      </section>

      {/* Release Notes & Installation Info */}
      <section className="web-section web-section--subtle">
        <div className="web-container web-grid web-grid--2">
          <Card padding="lg">
            <CardHeader>
              <h2 className="st-text-h3 web-card-title">
                {download.releaseNotesTitle}
              </h2>
              <Badge variant="neutral">{download.statusBadge}</Badge>
            </CardHeader>
            <CardBody>
              <div className="web-empty-state">
                <Icon size="lg" tone="muted">
                  <InfoIcon />
                </Icon>
                <h3 className="st-text-label web-card-title">
                  {download.releaseNotesEmptyTitle}
                </h3>
                <p className="st-text-small web-card-text">
                  {download.releaseNotesEmptyDescription}
                </p>
              </div>
            </CardBody>
          </Card>

          <Card padding="lg">
            <CardHeader>
              <h2 className="st-text-h3 web-card-title">
                {download.installationInfoTitle}
              </h2>
            </CardHeader>
            <CardBody>
              <p className="st-text-body web-card-text">
                {download.installationInfoIntro}
              </p>
              <ul className="web-bullet-list">
                {download.installationInfoItems.map((item) => (
                  <li key={item} className="st-text-small">
                    {item}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </div>
      </section>
    </div>
  );
}
