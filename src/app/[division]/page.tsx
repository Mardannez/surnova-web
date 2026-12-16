import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DivisionHero from '@/components/divisions/DivisionHero';
import ServiceCard from '@/components/divisions/ServiceCard';
import Solutions from '@/components/divisions/Solutions';
import { enterprise } from '@/lib/divisions';
import { siteUrl } from '@/lib/site';

type Props = { params: Promise<{ division: string }> };

export function generateStaticParams() {
  return enterprise.map(({ id }) => ({ division: id }));
}

function findDivision(id: string) {
  return enterprise.find((item) => item.id === id) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const division = findDivision((await params).division);
  const title = `${division.name} | ${division.summary} en Honduras`;
  const description = division.description;
  const url = siteUrl + division.href;
  return {
    title,
    description,
    keywords: [division.name, division.summary, 'Honduras'],
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'es_HN',
      siteName: 'SURNOVA TECH',
      title,
      description,
      url,
      images: division.lines
        ? [{ url: siteUrl + '/icons/icon-512x512.png', alt: 'SURNOVA TECH' }]
        : [
            {
              url: siteUrl + '/assets/images/solutions.png',
              alt: 'Desarrollo de software empresarial',
            },
          ],
    },
  };
}

export default async function DivisionPage({ params }: Props) {
  const division = findDivision((await params).division);
  return (
    <>
      <Header />
      <main>
        <DivisionHero division={division} />
        {division.lines ? (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <h2 className="text-section-title">Líneas de servicio previstas</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {division.lines.map(([icon, title, description]) => (
                <ServiceCard key={title} icon={icon} title={title} description={description} />
              ))}
            </div>
          </section>
        ) : (
          <Solutions />
        )}
      </main>
      <Footer />
    </>
  );
}
