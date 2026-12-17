// Set visited to true for each place you have been.

export type Place = {
  id: string;
  name: string;
  visited: boolean;
};

export const PLACES = [
  { id: 'monas', name: 'Monas', visited: true },
  { id: 'petronas', name: 'Petronas Twin Towers', visited: true },
  { id: 'bali', name: 'Bali', visited: true },
  { id: 'bromo', name: 'Mount Bromo', visited: true },
  { id: 'merlion', name: 'Merlion', visited: false },
  { id: 'wat-arun', name: 'Wat Arun', visited: false },
  { id: 'great-wall', name: 'Great Wall of China', visited: false },
  { id: 'torii', name: 'Fushimi Inari', visited: false },
  { id: 'opera-house', name: 'Sydney Opera House', visited: false },
  { id: 'tokyo', name: 'Tokyo', visited: false },
  { id: 'pyramids', name: 'Pyramids of Giza', visited: false },
  { id: 'colosseum', name: 'Colosseum', visited: false },
  { id: 'eiffel', name: 'Eiffel Tower', visited: false },
  { id: 'big-ben', name: 'Big Ben', visited: false },
  { id: 'golden-gate', name: 'Golden Gate Bridge', visited: false },
  { id: 'liberty', name: 'Statue of Liberty', visited: false },
] as const satisfies readonly Place[];

export type PlaceId = (typeof PLACES)[number]['id'];
