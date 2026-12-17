import { cn } from '@/lib/utils';

/** Handwritten "New" label for fresh posts and projects. */
export function NewMark({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="New"
      viewBox="0 0 60 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-7 w-[2.625rem] shrink-0 text-blue-400', className)}
    >
      {/* N */}
      <path d="M5 25C7 19 8 13 10.5 9C13 12 15 20 18 23C19 17 20.500 10 23 5" />
      {/* e */}
      <path d="M26 18C30 17.500 34 14 32.500 11.500C30 9 25.500 14 26 19C27 24 33 22 36.500 17.500" />
      {/* w */}
      <path d="M40 10C39.500 14 38 21 41 21C44 20.500 46 15.500 47.500 12C47 15.500 46.500 20 49 20C53 18.500 55 11 56.500 6" />
      {/* underline flick */}
      <path d="M3 33C11 32.500 19 30.500 27 30.500C24 33 19 35.500 23 36C33 35 47 29.500 58 25" />
    </svg>
  );
}
