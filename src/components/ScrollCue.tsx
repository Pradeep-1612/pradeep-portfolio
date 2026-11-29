import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "@carbon/icons-react";
import "./ScrollCue.css";

interface ScrollCueProps {
  activeSection: string;
  sections: { id: string; cueLabel: string }[];
}

const SCROLL_IDLE_MS = 150;

export default function ScrollCue({ activeSection, sections }: ScrollCueProps) {
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const onScroll = () => {
      setScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), SCROLL_IDLE_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  const index = Math.max(0, sections.findIndex((s) => s.id === activeSection));
  const current = sections[index];
  const isLast = index === sections.length - 1;
  const target = isLast ? sections[0] : sections[index + 1];

  return (
    <button
      type="button"
      className={`scroll-cue${scrolling ? " scroll-cue--hidden" : ""}`}
      aria-label={isLast ? "Back to top" : `Scroll to next section: ${current.cueLabel}`}
      onClick={() =>
        document.getElementById(target.id)?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    >
      <span className="scroll-cue-label">{current.cueLabel}</span>
      {isLast ? (
        <ArrowUp key={current.id} size={16} aria-hidden="true" />
      ) : (
        <ArrowDown key={current.id} size={16} aria-hidden="true" />
      )}
    </button>
  );
}
