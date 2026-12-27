import { Fragment } from "react";
import { splitHighlights } from "@/lib/content/highlights";

/** Text with *starred* words shown in the brand gradient. */
export function RichTitle({ value }: { value: string }) {
  return (
    <>
      {splitHighlights(value).map((p, i) =>
        p.highlight ? (
          <span key={i} className="text-gradient">
            {p.text}
          </span>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}
