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
