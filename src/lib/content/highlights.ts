/** Splits "Find your next *match*" into plain and gradient parts. */
export function splitHighlights(value: string): { text: string; highlight: boolean }[] {
  return value
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) =>
      part.length > 2 && part.startsWith("*") && part.endsWith("*")
        ? { text: part.slice(1, -1), highlight: true }
        : { text: part, highlight: false },
    );
}
