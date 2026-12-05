import React from "react";
import dynamic from "next/dynamic";
import SEO, { createWebPageSchema, createHowToSchema, createFaqSchema } from "@/components/SEO";
import ToolFaq, { type FaqItem } from "@/components/ToolFaq";

// Dynamic import to avoid SSR issues with Tone.js
const Metronome = dynamic(
  () => import("@/components/Metronome/Metronome"),
  { ssr: false }
);

const FAQS: FaqItem[] = [
  {
    q: "What BPM should I practice guitar at?",
    a: "Start at a tempo where you can play the part cleanly, often 60 to 80 BPM for new chord changes or scales. Raise it by 4 to 5 BPM only when you can play it perfectly several times in a row.",
  },
  {
    q: "How do I use the speed trainer?",
    a: "Set a starting tempo, a target tempo and how often to step up. The metronome then speeds up automatically, so you build speed gradually without touching the controls.",
  },
  {
    q: "What does tap tempo do?",
    a: "Tap the button in time with a song and the metronome sets its BPM to match. It is a quick way to find the tempo of a track you want to play along with.",
  },
  {
    q: "What are subdivisions for?",
    a: "Subdivisions add clicks between the main beats (eighth notes, triplets or sixteenth notes). They help you keep strumming and picking patterns even, especially at slow tempos.",
  },
];

function MetronomePage() {
  const jsonLd = [
    createWebPageSchema(
      "Free Online Metronome",
      "Practice guitar with a free online metronome",
      "/metronome"
    ),
    createHowToSchema(
      "How to Use a Metronome for Guitar Practice",
      "Use this free online metronome to improve your timing",
      [
        "Set your tempo with the slider, the − and + buttons, or the arrow keys",
        "Choose a time signature (2/4, 3/4, 4/4, 6/8 or 12/8) and a subdivision",
        "Press the play button or hit Space to start",
        "Practice along with the beat, keeping your strumming in time",
        "Use Tap Tempo to match the tempo of a song, or the speed trainer to build up gradually",
      ]
    ),
    createFaqSchema(FAQS),
  ];

  return (
    <>
      <SEO
        title="Free Online Metronome - Guitar Practice Tool"
        description="Free online metronome for guitar practice: 30–260 BPM, 2/4 to 12/8, subdivisions (eighths, triplets, 16ths), tap tempo, count-in and a speed trainer."
        canonical="/metronome"
        keywords={[
          "metronome",
          "online metronome",
          "free metronome",
          "guitar metronome",
          "practice metronome",
          "tap tempo",
          "bpm counter",
          "music timing",
        ]}
        jsonLd={jsonLd}
      />
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-4 pb-12">
        <Metronome />
      </div>
      <ToolFaq title="Guitar metronome FAQ" items={FAQS} current="/metronome" />
    </>
  );
}

export default MetronomePage;

