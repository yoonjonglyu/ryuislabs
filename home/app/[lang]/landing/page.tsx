import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '@/app/landing/landing.module.css';
import SubHeader from '@/components/common/SubHeader';
import Reveal from '@/components/common/Reveal';
import { LOCALES, normalizeLocale } from '@/constants/i18n';
import { getProductsData } from '@/constants/products';
import { getEngineeringProjects } from '@/constants/translations/projects';
import { getCompanyTranslation } from '@/constants/translations/company';
import { getUiTranslations } from '@/constants/translations/ui';
import { SITE_URL, getAlternateLanguages, getBreadcrumbSchema } from '@/constants/seo';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface ProductsLandingProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: ProductsLandingProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = normalizeLocale(lang);
  const ui = getUiTranslations(locale);

  const title = `${ui.nav.products} // SYSTEM_CATALOG`;
  const description = ui.landing.desc;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/landing`,
      languages: getAlternateLanguages('/landing'),
    },
    openGraph: {
      title: `${title} | RyuisLabs`,
      description,
      url: `${SITE_URL}/${locale}/landing`,
      locale,
    },
    twitter: {
      title: `${title} | RyuisLabs`,
      description,
    },
  };
}

export default async function ProductsLanding({ params }: ProductsLandingProps) {
  const { lang } = await params;
  const locale = normalizeLocale(lang);
  const productsData = getProductsData(locale);
  const engineeringProjects = getEngineeringProjects(locale);
  const companyData = getCompanyTranslation(locale);
  const ui = getUiTranslations(locale);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'RyuisLabs', url: `${SITE_URL}/${locale}` },
    { name: ui.nav.products, url: `${SITE_URL}/${locale}/landing` },
  ]);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${ui.nav.products} - RyuisLabs`,
    description: ui.landing.desc,
    url: `${SITE_URL}/${locale}/landing`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: productsData.catalogEntries.map((entry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: entry.name,
        description: entry.desc,
        url: entry.href ? (entry.external ? entry.href : `${SITE_URL}${entry.href}`) : undefined,
      })),
    },
  };

  const jsonLd = [breadcrumbSchema, collectionSchema];

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className={styles.gridBg} />

      <SubHeader breadcrumbs={[{ label: ui.nav.products }]} locale={locale} />

      <section className={`${styles.hero} ${styles.wrap}`}>
        <div className={styles.heroHead}>
          <div className={`${styles.eyebrow} ${styles.mono}`}>{ui.landing.badge}</div>
          <h1>
            {ui.landing.titleLine1}
            <br />
            {ui.landing.titleLine2}
          </h1>
          <p className={styles.sub}>{ui.landing.desc}</p>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.section}`}>
        <Reveal>
          <h2 className={styles.sectionTitle}>{ui.landing.appsTitle}</h2>
          <div className={styles.cardGrid}>
            {productsData.catalogEntries.map((entry) => {
              const isExternal = entry.external;
              const cardContent = (
                <>
                  <div className={styles.cardTop}>
                    <span className={`${styles.ref} ${styles.mono}`}>{entry.ref}</span>
                    {entry.status === 'live' ? (
                      <span className={`${styles.rating} ${styles.mono}`}>{entry.pricing === 'paid' ? ui.landing.paidApp : ui.landing.available}</span>
                    ) : (
                      <span className={`${styles.soonBadge} ${styles.mono}`}>{ui.landing.soonBadge}</span>
                    )}
                  </div>

                  <h3>{entry.name}</h3>
                  <p className={styles.tagline}>{entry.tagline}</p>
                  <p className={styles.desc}>{entry.desc}</p>

                  <div className={`${styles.cardFoot} ${styles.mono}`}>
                    {entry.href
                      ? entry.kind === 'series'
                        ? ui.landing.viewSeries
                        : isExternal
                        ? ui.landing.viewStore
                        : ui.landing.viewDetail
                      : ui.landing.comingSoon}
                  </div>
                </>
              );

              const cardClasses = `${styles.card} ${entry.status === 'soon' ? styles.cardSoon : ''} ${
                entry.href ? styles.cardLinkable : ''
              }`;

              if (entry.href) {
                if (isExternal) {
                  return (
                    <a
                      key={entry.key}
                      href={entry.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cardClasses}
                      style={{ ['--accent' as string]: entry.accent }}
                    >
                      {cardContent}
                    </a>
                  );
                }
                return (
                  <Link
                    key={entry.key}
                    href={entry.href}
                    className={cardClasses}
                    style={{ ['--accent' as string]: entry.accent }}
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <div
                  key={entry.key}
                  className={cardClasses}
                  style={{ ['--accent' as string]: entry.accent }}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className={`${styles.wrap} ${styles.section}`}>
        <Reveal>
          <h2 className={styles.sectionTitle}>{ui.landing.engineeringTitle}</h2>
          <p className={styles.sectionDescription}>{ui.landing.engineeringDesc}</p>
          <div className={styles.cardGrid}>
            {engineeringProjects.map((project) => (
              <article
                key={project.key}
                className={styles.card}
                style={{ ['--accent' as string]: project.accent }}
              >
                <div className={styles.cardTop}>
                  <span className={`${styles.ref} ${styles.mono}`}>{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p className={styles.tagline}>{project.tagline}</p>
                <p className={styles.desc}>{project.desc}</p>
                <div className={styles.projectLinks}>
                  <a href={project.archive} target="_blank" rel="noopener noreferrer" className={`${styles.projectLink} ${styles.mono}`}>
                    {ui.landing.viewProject}
                  </a>
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className={`${styles.projectLink} ${styles.mono}`}>
                    {ui.landing.viewProjectSite}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <footer className={`${styles.wrap} ${styles.footer} ${styles.mono}`}>
        <div>
          {companyData.companyInfo.name.toUpperCase()} © {companyData.companyInfo.established} {companyData.companyInfo.legalName}. {ui.footer.allRightsReserved}
        </div>
        <Link href={`/${locale}`} className={styles.backLink}>
          {ui.footer.backToHome}
        </Link>
      </footer>
    </div>
  );
}
