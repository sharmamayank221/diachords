import React from "react";
import { track } from "@/lib/analytics";

// Chrome/Edge/Android fire `beforeinstallprompt` once the PWA is installable. We hold the event and
// offer the install from a small banner, but only for returning visitors and never again for 30 days
// after it is dismissed. (iOS has no such event; the iOS app covers it.)
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const VISITS_KEY = "cog_visits";
const DISMISSED_KEY = "cog_install_dismissed";
const DISMISS_DAYS = 30;

function safeGet(k: string): string | null {
  try {
    return window.localStorage.getItem(k);
  } catch {
    return null;
  }
}
function safeSet(k: string, v: string) {
  try {
    window.localStorage.setItem(k, v);
  } catch {
    // ignore
  }
}

export default function InstallPrompt() {
  const [evt, setEvt] = React.useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    // count one visit per browser session
    try {
      if (!window.sessionStorage.getItem("cog_session_counted")) {
        window.sessionStorage.setItem("cog_session_counted", "1");
        safeSet(VISITS_KEY, String(Number(safeGet(VISITS_KEY) || 0) + 1));
      }
    } catch {
      // ignore
    }

    const standalone = window.matchMedia?.("(display-mode: standalone)").matches;
    if (standalone) return;

    const dismissedAt = Number(safeGet(DISMISSED_KEY) || 0);
    const recentlyDismissed = dismissedAt && Date.now() - dismissedAt < DISMISS_DAYS * 86400000;
    const returning = Number(safeGet(VISITS_KEY) || 0) >= 2;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvt(e as BeforeInstallPromptEvent);
      if (returning && !recentlyDismissed) {
        setVisible(true);
        track("pwa_install_prompt_shown");
      }
    };
    const onInstalled = () => {
      setVisible(false);
      track("pwa_installed");
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!visible || !evt) return null;

  const dismiss = () => {
    safeSet(DISMISSED_KEY, String(Date.now()));
    setVisible(false);
    track("pwa_install_dismissed");
  };
  const install = async () => {
    try {
      await evt.prompt();
      const { outcome } = await evt.userChoice;
      track("pwa_install_choice", { outcome });
      if (outcome === "dismissed") safeSet(DISMISSED_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    setEvt(null);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Install ChordsofGuitar"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 z-50 rounded-2xl bg-[#111] border border-white/10 p-4 shadow-xl text-white"
    >
      <p className="font-Inter text-sm font-semibold">Install ChordsofGuitar</p>
      <p className="font-Inter text-xs text-gray-400 mt-1">Open the tuner, metronome and chords from your home screen, even offline.</p>
      <div className="mt-3 flex gap-2">
        <button onClick={install} className="h-9 px-4 rounded-full bg-[#1BD79E] text-black font-Inter text-sm font-semibold">
          Install
        </button>
        <button onClick={dismiss} className="h-9 px-4 rounded-full font-Inter text-sm text-gray-300 hover:text-white">
          Not now
        </button>
      </div>
    </div>
  );
}
