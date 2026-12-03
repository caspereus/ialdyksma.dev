import { SITE_URL } from '@/libs/config/site';
import { generateMetadata as createPageMetadata } from '@/libs/utils/metadata';
import BookNotesContent from '@/modules/book-notes/BookNotesContent';
import { getBookNotes } from '@/modules/book-notes/utils';

export const metadata = createPageMetadata({
  title: "Aldy's book notes | ialdyksma.dev",
  description:
    'Notes from books Aldy Kusuma has read, covering productivity, life advice, fiction, and more.',
  alternates: {
    canonical: `${SITE_URL}/books`,
  },
  openGraph: {
    title: "Aldy's book notes",
    description:
      'Notes from books Aldy Kusuma has read, covering productivity, life advice, fiction, and more.',
    url: `${SITE_URL}/books`,
  },
});

export default function BooksPage() {
  const notes = getBookNotes();
  return <BookNotesContent notes={notes} />;
}
