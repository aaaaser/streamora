import {
  APP_NAME,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from '@streamora/shared';
import { Divider, Icon } from '@streamora/ui';
import { useLocale } from '../i18n/LocaleContext';
import { Link } from '../router/Link';
import { BrandMark } from './BrandMark';
import { ExternalLinkIcon } from './Icons';

export function Footer() {
  const { dictionary } = useLocale();
  const { nav, footer } = dictionary.web;

  return (
    <footer className="web-footer">
      <div className="web-container web-footer__inner">
        <div className="web-footer__grid">
          <div className="web-footer__brand-col">
            <Link to="/" className="web-brand">
              <BrandMark />
              <span className="web-brand__name">{APP_NAME}</span>
            </Link>
            <p className="web-footer__description st-text-small">
              {footer.description}
            </p>
          </div>

          <div className="web-footer__links-col">
            <h2 className="web-footer__heading st-text-label">
              {footer.navigationHeading}
            </h2>
            <ul className="web-footer__list">
              <li>
                <Link to="/" className="web-footer__link">
                  {nav.home}
                </Link>
              </li>
              <li>
                <Link to="/features" className="web-footer__link">
                  {nav.features}
                </Link>
              </li>
              <li>
                <Link to="/docs" className="web-footer__link">
                  {nav.docs}
                </Link>
              </li>
              <li>
                <Link to="/download" className="web-footer__link">
                  {nav.download}
                </Link>
              </li>
            </ul>
          </div>

          <div className="web-footer__links-col">
            <h2 className="web-footer__heading st-text-label">
              {footer.resourcesHeading}
            </h2>
            <ul className="web-footer__list">
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-footer__link web-footer__link--external"
                >
                  <span>{footer.githubRepo}</span>
                  <Icon size="xs" tone="muted">
                    <ExternalLinkIcon />
                  </Icon>
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-footer__link web-footer__link--external"
                >
                  <span>{footer.githubReleases}</span>
                  <Icon size="xs" tone="muted">
                    <ExternalLinkIcon />
                  </Icon>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Divider spacing="md" />

        <div className="web-footer__bottom">
          <p className="web-footer__copyright st-text-small">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
