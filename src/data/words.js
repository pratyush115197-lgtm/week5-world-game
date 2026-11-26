// Pool of possible solution words (all 5 letters, uppercase).
export const SOLUTIONS = [
  "APPLE","BRAVE","CRANE","DREAM","EAGLE","FLAME","GRAPE","HOUSE","IVORY","JOKER",
  "KNIFE","LEMON","MANGO","NIGHT","OCEAN","PLANT","QUEEN","RIVER","STONE","TIGER",
  "UNITY","VIVID","WATER","YOUTH","ZEBRA","BEACH","CLOUD","DANCE","EARTH","FIELD",
  "GHOST","HEART","IMAGE","JELLY","KARMA","LIGHT","MUSIC","NOBLE","OLIVE","PIANO",
  "QUIET","ROBOT","SMILE","TRAIN","ULTRA","VOICE","WORLD","XENON","YIELD","ZESTY",
  "ALARM","BLAZE","CANDY","DELTA","EMBER","FROST","GLASS","HONEY","INDEX","JUICE",
  "KAYAK","LUNAR","MAPLE","NURSE","ORBIT","PEARL","QUILT","RADIO","SOLAR","TOAST"
];

export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export const pickRandomWord = () =>
  SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)];
