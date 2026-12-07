export type Token = {
  text: string;
  accent: boolean;
  /** render a space after this token */
  space: boolean;
};

const HAN = "\\u3400-\\u9fff\\uf900-\\ufaff";
const CJK_PUNCT = "\\u3000-\\u303f\\uff00-\\uffef\\u2014\\u2026\\u201c\\u201d";
const HAN_TEST = new RegExp(`[${HAN}]`);
// One Han character + any trailing CJK punctuation, or a run of anything else.
const HAN_SPLIT = new RegExp(`[${HAN}][${CJK_PUNCT}]*|[^${HAN}]+`, "g");

/**
 * Splits a string into animatable tokens.
 * `*word*` marks an accent. Latin/Cyrillic split by words, Chinese by character.
 */
export function tokenize(input: string): Token[] {
  const out: Token[] = [];
  input.split("*").forEach((part, index) => {
    const accent = index % 2 === 1;
    part
      .split(/(\s+)/)
      .filter(Boolean)
      .forEach((chunk) => {
        if (/^\s+$/.test(chunk)) {
          if (out.length) out[out.length - 1].space = true;
          return;
        }
        if (HAN_TEST.test(chunk)) {
          (chunk.match(HAN_SPLIT) ?? [chunk]).forEach((piece) => {
            out.push({ text: piece, accent, space: false });
          });
          return;
        }
        out.push({ text: chunk, accent, space: false });
      });
  });
  return out;
}

/** Renders `*word*` accents as plain segments (no splitting). */
export function accentSegments(input: string) {
  return input.split("*").map((text, index) => ({ text, accent: index % 2 === 1 }));
}

export type Glyph = {
  text: string;
  accent: boolean;
};

export type RevealGroup = {
  glyphs: Glyph[];
  /** Keep this group on one line. Used for CJK words and accent phrases. */
  nowrap: boolean;
};

const CLAUSE = /[^，。、：；！？]*[，。、：；！？]?/g;

function hanCount(glyphs: Glyph[]) {
  return glyphs.reduce((n, glyph) => n + (HAN_TEST.test(glyph.text) ? Array.from(glyph.text).length : 0), 0);
}

function pushLatin(part: string, accent: boolean, groups: RevealGroup[]) {
  part
    .split(/(\s+)/)
    .filter(Boolean)
    .forEach((chunk) => {
      if (/^\s+$/.test(chunk)) {
        const last = groups[groups.length - 1];
        if (last) last.glyphs.push({ text: chunk, accent: false });
        return;
      }
      groups.push({ glyphs: [{ text: chunk, accent }], nowrap: false });
    });
}

/**
 * Line-break groups for a reveal title.
 * Chinese breaks only on clause punctuation, and an accent phrase stays intact.
 * A short word that follows an accent (伙伴 after 一个) stays on the same line.
 */
export function revealGroups(input: string): RevealGroup[] {
  const groups: RevealGroup[] = [];

  input.split("*").forEach((part, index) => {
    if (!part) return;
    const accent = index % 2 === 1;

    if (accent && HAN_TEST.test(part)) {
      groups.push({
        glyphs: Array.from(part).map((text) => ({ text, accent: true })),
        nowrap: true,
      });
      return;
    }

    if (!HAN_TEST.test(part)) {
      pushLatin(part, accent, groups);
      return;
    }

    for (const clause of part.match(CLAUSE) ?? []) {
      if (!clause) continue;
      if (!HAN_TEST.test(clause)) {
        pushLatin(clause, false, groups);
        continue;
      }
      groups.push({
        glyphs: Array.from(clause).map((text) => ({ text, accent: false })),
        nowrap: true,
      });
    }
  });

  const merged: RevealGroup[] = [];
  for (let i = 0; i < groups.length; i++) {
    const group = groups[i];
    const next = groups[i + 1];
    const accentHan = group.nowrap && group.glyphs.every((glyph) => glyph.accent && HAN_TEST.test(glyph.text));
    if (accentHan && next?.nowrap && hanCount(next.glyphs) > 0 && hanCount(next.glyphs) <= 3) {
      merged.push({ glyphs: [...group.glyphs, ...next.glyphs], nowrap: true });
      i += 1;
      continue;
    }
    merged.push(group);
  }

  return merged;
}
