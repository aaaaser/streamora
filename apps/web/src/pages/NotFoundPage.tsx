import { Button, Card, CardBody } from '@streamora/ui';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLocale } from '../i18n/LocaleContext';
import { useRouter } from '../router/RouterContext';

export function NotFoundPage() {
  const { dictionary } = useLocale();
  const { navigate } = useRouter();
  const { notFound, meta } = dictionary.web;

  useDocumentMeta(meta.notFound);

  return (
    <section className="web-section web-not-found">
      <div className="web-container web-not-found__inner">
        <Card padding="lg" className="web-not-found__card">
          <CardBody>
            <p className="web-not-found__code">{notFound.code}</p>
            <h1 className="st-text-h1 web-card-title">{notFound.title}</h1>
            <p className="st-text-body web-card-text">{notFound.description}</p>
            <div className="web-actions web-not-found__actions">
              <Button variant="primary" onClick={() => navigate('/')}>
                {notFound.homeCta}
              </Button>
              <Button variant="secondary" onClick={() => navigate('/docs')}>
                {notFound.docsCta}
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </section>
  );
}
