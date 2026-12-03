import { type Metadata } from 'next';
import { notFound } from 'next/navigation';

import { SITE_URL } from '@/libs/config/site';
import { generateMetadata as createPageMetadata } from '@/libs/utils/metadata';
import BookNoteDetail from '@/modules/book-notes/BookNoteDetail';
import { getBookNote, getPublishedBookNotes } from '@/modules/book-notes/utils';

type BookNotePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getPublishedBookNotes().map((note) => ({
    slug: note.slug,
  }));
}

export async function generateMetadata(props: BookNotePageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const note = getBookNote(slug);

  if (!note || note.metadata.notesStatus !== 'Published') {
    return {};
  }

  const url = `${SITE_URL}/books/${note.slug}`;

  return createPageMetadata({
    title: `${note.metadata.title} | Aldy's book notes`,
    description: note.metadata.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: note.metadata.title,
      description: note.metadata.summary,
      type: 'article',
      publishedTime: note.metadata.publishedAt,
      url,
    },
  });
}

export default async function BookNotePage(props: BookNotePageProps) {
  const { slug } = await props.params;
  const note = getBookNote(slug);

  if (!note || note.metadata.notesStatus !== 'Published' || slug.length === 0) {
    return notFound();
  }

  return <BookNoteDetail note={note} />;
}
