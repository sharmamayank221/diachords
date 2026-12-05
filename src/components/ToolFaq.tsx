import Link from "next/link";
import { track } from "@/lib/analytics";

export interface FaqItem {
  q: string;
  a: string;
}

const TOOLS = [
  { href: "/tuner", label: "Guitar tuner" },
  { href: "/metronome", label: "Metronome" },
  { href: "/scales", label: "Scales" },
  { href: "/ear-training", label: "Ear training" },
  { href: "/jam", label: "Jam along" },
  { href: "/chords", label: "Chord library" },
];

// Visible FAQ + links to the other tools. The same items feed the FAQPage JSON-LD
// (createFaqSchema), so what Google reads always matches what visitors see.
export default function ToolFaq({ title, items, current }: { title: string; items: FaqItem[]; current: string }) {
  return (
    <section aria-labelledby="tool-faq" className="max-w-3xl mx-auto px-4 md:px-6 pb-16 text-white">
      <h2 id="tool-faq" className="font-Lora text-2xl">
        {title}
      </h2>
      <dl className="mt-4 space-y-5">
        {items.map((f) => (
          <div key={f.q}>
            <dt className="font-Inter font-medium">{f.q}</dt>
            <dd className="font-Inter text-gray-400 mt-1 leading-relaxed">{f.a}</dd>
          </div>
        ))}
      </dl>
      <nav aria-label="More guitar tools" className="mt-10">
        <h3 className="font-Lora text-lg">More free guitar tools</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {TOOLS.filter((t) => t.href !== current).map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                onClick={() => track("tool_cross_link", { from: current, to: t.href })}
                className="inline-flex h-9 px-3.5 items-center rounded-full bg-[#161616] hover:bg-[#222] font-Inter text-sm"
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
