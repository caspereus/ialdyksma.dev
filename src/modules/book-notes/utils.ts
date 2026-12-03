import fs from 'fs';
import path from 'path';

export type NotesStatus = 'Published' | 'Not Started' | 'Reading Postponed';

export type BookNoteMetadata = {
  title: string;
  author: string;
  fiction: boolean;
  genres: string[];
  rating?: string;
  startedAt?: string;
  finishedAt: string;
  notesStatus: NotesStatus;
  publishedAt: string;
  summary: string;
};

export type BookNote = {
  metadata: BookNoteMetadata;
  slug: string;
  content: string;
};

const NOTES_DIR = path.join(process.cwd(), 'src', 'modules', 'book-notes', 'notes');

function getMDXFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
}

function parseFrontMatter(fileContent: string): {
  metadata: BookNoteMetadata;
  content: string;
} {
  const frontMatterRegex = /---\s*([\s\S]*?)\s*---/;
  const match = frontMatterRegex.exec(fileContent);
  const frontMatterBlock = match![1];
  const content = fileContent.replace(frontMatterRegex, '').trim();

  const metadata: Partial<BookNoteMetadata> = {};

  frontMatterBlock
    .trim()
    .split('\n')
    .forEach((line) => {
      const [key, ...valueArr] = line.split(': ');
      let value = valueArr.join(': ').trim();
      value = value.replace(/^['"](.*)['"]$/, '$1');
      const trimmedKey = key.trim();

      if (trimmedKey === 'genres') {
        metadata.genres = value.split('|').map((genre) => genre.trim());
      } else if (trimmedKey === 'fiction') {
        metadata.fiction = value.toLowerCase() === 'true';
      } else {
        (metadata as Record<string, string>)[trimmedKey] = value;
      }
    });

  return { metadata: metadata as BookNoteMetadata, content };
}

export function getBookNotes(): BookNote[] {
  const files = getMDXFiles(NOTES_DIR);

  const notes = files.map((file) => {
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), 'utf-8');
    const { metadata, content } = parseFrontMatter(raw);
    const slug = path.basename(file, path.extname(file));
    return { metadata, slug, content };
  });

  return notes.sort(
    (a, b) => new Date(b.metadata.finishedAt).valueOf() - new Date(a.metadata.finishedAt).valueOf(),
  );
}

export function getPublishedBookNotes(): BookNote[] {
  return getBookNotes().filter((note) => note.metadata.notesStatus === 'Published');
}

export function getBookNote(slug: string): BookNote | undefined {
  return getBookNotes().find((note) => note.slug === slug);
}
