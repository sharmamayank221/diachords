import React from "react";
import Link from "next/link";
import { getRecentChords, type RecentChord } from "@/lib/recentChords";
import { track } from "@/lib/analytics";

// Read after mount so server and client markup match; renders nothing until there is history.
export default function RecentChords({
  exclude,
  heading = "Pick up where you left off",
  className = "",
}: {
  exclude?: string;
  heading?: string;
  className?: string;
}) {
  const [items, setItems] = React.useState<RecentChord[]>([]);

  React.useEffect(() => {
    setItems(getRecentChords().filter((c) => c.href !== exclude));
  }, [exclude]);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="recent-chords" className={className}>
      <h2 id="recent-chords" className="font-Lora text-xl md:text-2xl">
        {heading}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              onClick={() => track("recent_chord_click", { chord: c.display })}
              className="inline-flex h-9 px-3.5 items-center rounded-full bg-[#161616] hover:bg-[#222] font-Lora text-[15px] text-white"
            >
              {c.display}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
