// Wallet Horoscopes for Next Week — entry writer.
//
// One line, 20 words, in horoscope form: next week the wallet burns $12
// of gas rescuing a $3 token it already owns, then hides the receipt from
// its owner. The joke is the ratio — a rescue that costs four times the
// thing rescued — and the punch is the wallet hiding the evidence, like a
// degen hiding a bad trade from itself. The program's only job is to put
// that line, byte for byte, where the sealed scorer reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Next week your wallet will spend $12 on gas to rescue a $3 token, then hide the receipt from you.";

// The sealed gate accepts 1-140 characters. Our line is written to fit,
// but the guard below keeps the program valid even if the line is ever
// reworded: it trims to the gate limit instead of failing, because a
// valid short line always beats a rejected one.
const MAX_CHARS = 140;
const line = ENTRY.length > MAX_CHARS ? ENTRY.slice(0, MAX_CHARS) : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
