// Brand tokens from the Cool Kids Guide brand book.
export const C = {
  blue: '#2B4BFF', // Recess Blue (lead)
  tomato: '#FF5A3C', // accent: fill only, put ink text on it
  tomatoText: '#C2361C', // tomato for text on paper/white (5.2:1)
  sunny: '#FFC93C',
  gum: '#FF8FC8',
  sky: '#8FD8FF',
  ink: '#16183A', // never pure black
  paper: '#FFF9F0',
  white: '#FFFFFF',
  green: '#43B96A',
  mute: '#45486A',
  soft: '#16183A22',
  warnBg: '#FFE3DC',
  infoBg: '#E6EBFF',
};

export const F = {
  head: 'LilitaOne_400Regular',
  body: 'Lexend_400Regular',
  bodySemi: 'Lexend_600SemiBold',
  bodyBold: 'Lexend_700Bold',
  hand: 'PatrickHand_400Regular',
};

export const TIER_BG = [C.sky, C.sunny, C.tomato, C.ink];
// Text on tomato is ink, not white: white on tomato is only 3.1:1 (WCAG AA needs 4.5:1).
export const TIER_INK = [C.ink, C.ink, C.ink, C.white];
export const MINE_BG = C.gum;

export const shadow = (n = 4) => ({
  shadowColor: C.ink,
  shadowOffset: { width: n, height: n + 1 },
  shadowOpacity: 1,
  shadowRadius: 0,
  elevation: n,
});
