import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { WarningNotice, LegalNotice } from '../components/ui/Notice';
import { CtaBand } from '../components/ui/CtaBand';
import { getPost } from '../data/posts';
import { usePageSeo } from '../hooks/usePageSeo';
import NotFoundPage from './NotFoundPage';

export default function PostPage() {
  const { slug = '' } = useParams();
  const post = getPost(slug);
  usePageSeo(post ? `/insights/${post.slug}` : '/404');
  if (!post) return <NotFoundPage />;
  return (
    <>
      <PageHero crumbs={[{ label: 'Insights', to: '/insights' }, { label: post.category }]} eyebrow={post.category} title={post.title} intro={post.excerpt} />
      <Section>
        <article className="mx-auto max-w-3xl">
          <WarningNotice className="mb-10"><strong>General guidance.</strong> This article offers practical guidance only and is not legal advice. Verify anything that touches immigration rules against current official sources.</WarningNotice>
          <div className="prose-pe text-lg">{post.body.map((b, i) => (<section key={i}>{b.heading && <h2 className="font-serif">{b.heading}</h2>}{b.paragraphs.map((p) => <p key={p}>{p}</p>)}</section>))}</div>
          <LegalNotice className="mt-10" />
          <p className="mt-8"><Link to="/insights" className="link-arrow">&larr; Back to all insights</Link></p>
        </article>
      </Section>
      <CtaBand />
    </>
  );
}
