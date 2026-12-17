import { type PlaceId } from '@/lib/places';

// Pixel art, one character per pixel and "." for empty. The dark outline is added in code.

const PALETTE: Record<string, string> = {
  r: '#e5533d', // red
  R: '#a8322a',
  w: '#f5f5f4', // white
  W: '#c8c8d0',
  g: '#8b8b99', // stone
  G: '#5d5d6b',
  n: '#86c25a', // green
  N: '#4f8a3f',
  b: '#7cc4f4', // blue
  B: '#3f7fc4',
  y: '#f6c945', // gold
  o: '#e8893a', // orange
  t: '#e0bd86', // sand
  T: '#a9774a',
  c: '#7fc8b0', // copper green
  C: '#4a9484',
};

const OUTLINE = '#4a4658';

export const SPRITE_SIZE = 16;

const SPRITES: Record<PlaceId, string[]> = {
  'golden-gate': [
    '................',
    '....r......r....',
    '...rRr....rRr...',
    '...r.r....r.r...',
    '..wrRrw..wrRrw..',
    '..wr.r.ww.r.rw..',
    '.w.rRr....rRr.w.',
    '.w.r.r....r.r.w.',
    'w..rRr....rRr..w',
    'rrrrrrrrrrrrrrrr',
    'RRRRRRRRRRRRRRRR',
    '...R.R....R.R...',
    '...R.R....R.R...',
    'bbbgggbbbbgggbbb',
    'BBBBBBBBBBBBBBBB',
    '................',
  ],
  bromo: [
    '.........ww.....',
    '.......wwwwww...',
    '......wwwWWww...',
    '.......wWWw.....',
    '........WW......',
    '......ooooo.....',
    '.....GGoooGG....',
    '.....gGGoGGg....',
    '....ggGgGGgGg...',
    '....gNgGggGgN...',
    '...NnNgNngNnNN..',
    '..NnnNnNnnNnnNN.',
    '.NnnnNnnNnnnNnNN',
    'NnnnnnNnnnnNnnnN',
    'TTTTTTTTTTTTTTTT',
    '................',
  ],
  merlion: [
    '....WW..........',
    '...WwwWW........',
    '..WwwwwwW.......',
    '..wwkwwwWW......',
    '.bbwwwwwWW......',
    'bb.bwwwwWW......',
    'b...wWwWW.......',
    'b....WwwW...W...',
    'b....wwWww.wW...',
    'b....wWwwwwwW...',
    'b....wwWwwwW....',
    'b...gwwwwwgg....',
    'bb..gggggggg....',
    'bbbbbbbbbbbbbbbb',
    'BBBBBBBBBBBBBBBB',
    '................',
  ],
  monas: [
    '.......o........',
    '......oyo.......',
    '......yyy.......',
    '.......y........',
    '......TTT.......',
    '.......w........',
    '......wwW.......',
    '......wwW.......',
    '......wwW.......',
    '.....wwwWW......',
    '.....wwwWW......',
    '..tttttttttttt..',
    '...TTwwWWwwTT...',
    '..wwwwwwwwwwWW..',
    '.WWWWWWWWWWWWWW.',
    '................',
  ],
  'wat-arun': [
    '.......y........',
    '.......y........',
    '......wow.......',
    '......WwW.......',
    '.....wwowW......',
    '.....WcwcW......',
    '....wwwowwW.....',
    '.y..WcWwWcW..y..',
    '.w.wwwwowwwW.w..',
    'wow.WcWwWcW.wow.',
    'WwWwwwwowwwWWwW.',
    'wcwWcWwwwWcWwcw.',
    'wwwwwwwTwwwwwww.',
    'ooooooTTToooooo.',
    'WWWWWWWWWWWWWWWW',
    '................',
  ],
  petronas: [
    '................',
    '....y......y....',
    '....W......W....',
    '...wWg....wWg...',
    '...wbg....wbg...',
    '..wwWgg..wwWgg..',
    '..wbbbg..wbbbg..',
    '..wwWggWWwwWgg..',
    '..wbbbgggwbbbg..',
    '..wwWgg..wwWgg..',
    '..wbbbg..wbbbg..',
    '..wwWgg..wwWgg..',
    '..wbbbg..wbbbg..',
    '.wwwWggggwwWggg.',
    '.NNNNNNNNNNNNNN.',
    '................',
  ],
  bali: [
    '................',
    '....y......y....',
    '....o......o....',
    '...go......og...',
    '...oo......oo...',
    '..ggo......ogg..',
    '..ooo......ooo..',
    '.g.oo......oo.g.',
    '.gggo......oggg.',
    '.oooo......oooo.',
    'ggggo......ogggg',
    'ooooo......ooooo',
    'gogoo......oogog',
    'ggggggttttgggggg',
    'NNNNNttttttNNNNN',
    '................',
  ],
  tokyo: [
    '................',
    '.......r........',
    '.......w........',
    '.......r........',
    '......rrr.......',
    '......www.......',
    '......r.r.......',
    '.....wwwww......',
    '.....rrrrr......',
    '.....r.r.r......',
    '....rr.r.rr.....',
    '....wwwwwww.....',
    '...rr.....rr....',
    '..rr.......rr...',
    '.NNNNNNNNNNNNN..',
    '................',
  ],
  'big-ben': [
    '.......y........',
    '.......G........',
    '......GGG.......',
    '.....GGGGG......',
    '.....tTtTt......',
    '.....twwwt......',
    '.....twkwt......',
    '.....twwkt......',
    '.....TTTTT......',
    '.....tTtTt......',
    '.....tTtTt......',
    '.....tTtTt..tt..',
    '..tt.tTtTt.tttt.',
    '.ttttttttttTtTt.',
    '.TtTtTtTtTtTtTt.',
    '................',
  ],
  'great-wall': [
    '................',
    '..........t.t.t.',
    '..........ttttt.',
    '..........tTtTt.',
    '..........ttttt.',
    '......t.t.ttttt.',
    '......ttttttTtt.',
    '..t.t.tTttttttt.',
    '..tttttttNNttttN',
    't.tTtttNNnnNNNNn',
    'ttttNNNnnnnnnnnn',
    'NNNNnnnnNnnnnNnn',
    'nnnnnnNnnnnNnnnn',
    'nNnnnnnnnnnnnnNn',
    'NNNNNNNNNNNNNNNN',
    '................',
  ],
  colosseum: [
    '................',
    '................',
    '........tttt....',
    '......tttTttt...',
    '....tttTtttTtt..',
    '..tttTtkTtkTtkt.',
    '.ttkttttttttttt.',
    '.tTTTTTTTTTTTTt.',
    '.tkttkttkttkttt.',
    '.tkttkttkttkttt.',
    '.TTTTTTTTTTTTTT.',
    '.tkttkttkttkttt.',
    '.tkttkttkttkttt.',
    'tttttttttttttttt',
    'TTTTTTTTTTTTTTTT',
    '................',
  ],
  pyramids: [
    '................',
    '.............yy.',
    '.............yy.',
    '................',
    '.......y........',
    '......ytT.......',
    '.....ytTTT......',
    '....ttttTTT.....',
    '....tttttTTT....',
    '...tttttTTTTy...',
    '..ttttttTTTytT..',
    '.tttttttTTytTTT.',
    'tttttttTTTttTTTT',
    'yyyyyyyyyyyyyyyy',
    'oooooooooooooooo',
    '................',
  ],
  eiffel: [
    '.......r........',
    '.......T........',
    '.......T........',
    '......TtT.......',
    '......TtT.......',
    '......T.T.......',
    '.....TTTTT......',
    '.....T.t.T......',
    '.....T.t.T......',
    '....TTTTTTT.....',
    '....TtT.TtT.....',
    '...TtT...TtT....',
    '...TT.....TT....',
    '..TtT.....TtT...',
    '.NNNNNNNNNNNNN..',
    '................',
  ],
  liberty: [
    '...y............',
    '..yoy...........',
    '...y....c.c.....',
    '...C...cccccc...',
    '...C....ccc.....',
    '...cc...cCc.....',
    '....cc..ccc.....',
    '.....cccccccc...',
    '......ccCcCCyy..',
    '.......cccC.yy..',
    '......cCccCc....',
    '......cccCcc....',
    '.....tttttttt...',
    '.....TtTtTtTT...',
    '....tttttttttt..',
    '................',
  ],
  'opera-house': [
    '................',
    '................',
    '........w.......',
    '.......ww.......',
    '......wwW....w..',
    '.....wwwW...wW..',
    '...w.wwWW..wwW..',
    '..wwwwwWWw.wwW..',
    '.wwWwwWWwwwwWW..',
    '.wWWwwWWwwWwWWw.',
    'wwWWwWWWwWWwWWww',
    'tttttttttttttttt',
    'TtTTtTTtTTtTTtTt',
    'bbbbbbbbbbbbbbbb',
    'BBbBBBbBBBbBBBbB',
    '................',
  ],
  torii: [
    '................',
    'kk............kk',
    'kkkkkkkkkkkkkkkk',
    '.rrrrrrrrrrrrrr.',
    '...rr......rr...',
    '...rr..yy..rr...',
    '.rrrrrrrrrrrrrr.',
    '...rr......rr...',
    '...rr......rr...',
    '...rr......rr...',
    '...rr......rr...',
    '...rr......rr...',
    '...RR......RR...',
    '..kkkk....kkkk..',
    'NNNNNNNNNNNNNNNN',
    '................',
  ],
};

export type Layer = { fill: string; d: string };

/** One path per colour, with neighbouring pixels in a row joined into one run. */
function toLayers(rows: string[]): Layer[] {
  const at = (x: number, y: number) => {
    const char = rows[y]?.[x];
    return char && char !== '.' ? char : undefined;
  };
  const runs = new Map<string, string>();

  for (let y = -1; y <= SPRITE_SIZE; y++) {
    let start = -1;
    let current: string | undefined;

    for (let x = -1; x <= SPRITE_SIZE + 1; x++) {
      const char = at(x, y);
      const touches = at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1);
      // "k" is the black used for doors, windows and beams
      // An empty pixel beside a drawn one becomes outline
      let fill = touches ? OUTLINE : undefined;
      if (char) fill = PALETTE[char] ?? OUTLINE;

      if (fill !== current) {
        if (current) {
          runs.set(current, `${runs.get(current) ?? ''}M${start} ${y}h${x - start}v1H${start}z`);
        }
        current = fill;
        start = x;
      }
    }
  }

  return [...runs].map(([fill, d]) => ({ fill, d }));
}

// The bucket list page's header, drawn the same way
export const BUCKET = toLayers([
  '................',
  '......GGGG......',
  '....GG....GG....',
  '...G........G...',
  '..G..........G..',
  '..G..........G..',
  '.wwwwwwwwwwwwww.',
  '.GbbbbbbbbbbbbG.',
  '.WWBBBBBBBBBBWg.',
  '..wwWWWWWWWWgg..',
  '..rrrrrrrrrrRR..',
  '..wwWWWWWWWggg..',
  '...wWWWWWWWgg...',
  '...wWWWWWWggg...',
  '....gggggggg....',
  '................',
]);

export const LANDMARKS = Object.fromEntries(
  Object.entries(SPRITES).map(([id, rows]) => [id, toLayers(rows)]),
) as Record<PlaceId, Layer[]>;
