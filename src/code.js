// Splits a line of JavaScript into coloured parts: [text, class]
const PARTS = /(\/\/.*|"[^"]*"|\b(?:const|await|async|if|return|new)\b|\b\w+(?=\())/;

export const colour = (line) =>
  line.split(PARTS).map((text, i) => {
    if (i % 2 === 0) return [text, ""];
    if (text.startsWith("//")) return [text, "c-note"];
    if (text.startsWith('"')) return [text, "c-text"];
    return [text, /^(const|await|async|if|return|new)$/.test(text) ? "c-key" : "c-call"];
  });
