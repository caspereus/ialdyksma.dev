export type BucketItem = {
  title: string;
  done: boolean;
  note?: string;
};

// Sample entries. Replace them with your own and set done to true as you go.
export const BUCKET_LIST: BucketItem[] = [
  { title: 'Ship a side project', done: true, note: 'Say which one, and when.' },
  { title: 'Travel to another country', done: true, note: 'Say where, and what stuck with you.' },
  { title: 'Climb a volcano for the sunrise', done: true },
  { title: 'Speak at a conference', done: false },
  { title: 'See the northern lights', done: false },
  { title: 'Run a half marathon', done: false },
  { title: 'Learn to scuba dive', done: false },
  { title: 'Publish an app that strangers use every week', done: false },
];
