// Sample data for /book-notes. Replace with real notes before making the page public.

export type BookNote = {
  slug: string;
  title: string;
  author: string;
  isFiction: boolean;
  genres: string[];
  rating: number; // out of 5
  startedAt: string;
  finishedAt: string;
  summary: [string, string, string];
  impressions: string;
  discovery: string;
  audience: string;
};

export const BOOK_NOTES: BookNote[] = [
  {
    slug: 'the-power-of-habit',
    title: 'The Power of Habit',
    author: 'Charles Duhigg',
    isFiction: false,
    genres: ['Productivity', 'Life Advice'],
    rating: 5,
    startedAt: '2026-01-05',
    finishedAt: '2026-01-18',
    summary: [
      'A habit runs as a loop of cue, routine and reward.',
      'Changing the routine works better than trying to erase the habit.',
      'One keystone habit can set off changes in many others.',
    ],
    impressions: 'The experiments make the ideas easy to remember and to try.',
    discovery: 'It kept coming up in talks about building routines.',
    audience: 'Anyone who wants to understand why they repeat what they do.',
  },
  {
    slug: 'ready-player-one',
    title: 'Ready Player One',
    author: 'Ernest Cline',
    isFiction: true,
    genres: ['Sci-Fi'],
    rating: 4,
    startedAt: '2026-02-02',
    finishedAt: '2026-02-14',
    summary: [
      'People escape a worn-out world inside a huge virtual one.',
      'Its creator leaves behind a hunt with his fortune as the prize.',
      'A teenage player races a company that wants to own it all.',
    ],
    impressions: 'A quick, playful read that is heavy on eighties references.',
    discovery: 'I wanted the book after hearing about the film.',
    audience: 'Anyone who grew up with games.',
  },
  {
    slug: 'make-time',
    title: 'Make Time',
    author: 'Jake Knapp & John Zeratsky',
    isFiction: false,
    genres: ['Productivity'],
    rating: 4,
    startedAt: '2026-03-01',
    finishedAt: '2026-03-12',
    summary: [
      'Pick one highlight to protect each day.',
      'Cut the defaults that pull at your attention.',
      'Treat the tactics as experiments and keep what works.',
    ],
    impressions: 'Practical and light, with small things to try straight away.',
    discovery: 'I was looking for something on focus.',
    audience: 'People whose days disappear into notifications.',
  },
  {
    slug: 'show-your-work',
    title: 'Show Your Work!',
    author: 'Austin Kleon',
    isFiction: false,
    genres: ['Life Advice'],
    rating: 4,
    startedAt: '2026-04-03',
    finishedAt: '2026-04-08',
    summary: [
      'Share the process, not only the finished thing.',
      'Small, regular updates are how people find you.',
      'Teaching what you know costs little and builds trust.',
    ],
    impressions: 'Short and encouraging. It made publishing feel less scary.',
    discovery: 'It is the follow-up to Steal Like an Artist.',
    audience: 'Anyone who builds things and keeps them to themselves.',
  },
  {
    slug: 'steal-like-an-artist',
    title: 'Steal Like an Artist',
    author: 'Austin Kleon',
    isFiction: false,
    genres: ['Life Advice'],
    rating: 4,
    startedAt: '2026-05-10',
    finishedAt: '2026-05-15',
    summary: [
      'Nothing is fully original, so choose your influences well.',
      'Start making before you feel ready.',
      'Side projects and hobbies feed the main work.',
    ],
    impressions: 'Easy to finish in a sitting and worth opening again.',
    discovery: 'Picked it up in a bookstore.',
    audience: 'Anyone stuck waiting for an original idea.',
  },
  {
    slug: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    isFiction: false,
    genres: ['Productivity', 'Life Advice'],
    rating: 5,
    startedAt: '2026-06-01',
    finishedAt: '2026-06-20',
    summary: [
      'Small improvements compound over time.',
      'Make good habits obvious, attractive, easy and satisfying.',
      'Lasting change starts with who you want to become.',
    ],
    impressions: 'The clearest how-to on habits in this list.',
    discovery: 'The natural next read after The Power of Habit.',
    audience: 'Anyone who wants a system rather than more willpower.',
  },
  {
    slug: 'harry-potter-and-the-prisoner-of-azkaban',
    title: 'Harry Potter and the Prisoner of Azkaban',
    author: 'J. K. Rowling',
    isFiction: true,
    genres: ['Fantasy'],
    rating: 5,
    startedAt: '2026-07-04',
    finishedAt: '2026-07-19',
    summary: [
      'A prisoner escapes and seems to be coming for Harry.',
      'The school year reopens old stories about his parents.',
      'Little is what it first appears to be.',
    ],
    impressions: 'Tighter and darker than the two before it.',
    discovery: 'A reread of an old favourite.',
    audience: 'Anyone who likes a mystery inside a fantasy.',
  },
];
