"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Choice = "accepted" | "rejected";
const key = "africhem-consent-v1";
export function CookieNotice() {
  const [choice, setChoice] = useState<Choice | null | "loading">("loading");
  const [managing, setManaging] = useState(false);
  const [functional, setFunctional] = useState(false);
  useEffect(() => {
    const read = () => {
      try { const saved = localStorage.getItem(key); setChoice(saved === "accepted" || saved === "rejected" ? saved : null); setFunctional(saved === "accepted"); }
      catch { setChoice(null); }
    };
    read();
    window.addEventListener("storage", read);
    const open = () => setManaging(true);
    window.addEventListener("africhem-cookie-settings", open);
    return () => { window.removeEventListener("storage", read); window.removeEventListener("africhem-cookie-settings", open); };
  }, []);
  function save(next: Choice) {
    try {
      localStorage.setItem(key, next);
      localStorage.removeItem("africhem-storage-notice");
      if (next === "rejected") { localStorage.removeItem("africhem-theme"); sessionStorage.removeItem("africhem-intro-v1"); }
      else localStorage.setItem("africhem-theme", document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    } catch { /* This visit still respects the selection. */ }
    setChoice(next); setFunctional(next === "accepted"); setManaging(false);
  }
  if (choice === "loading" || (choice && !managing)) return null;
  return <aside className="cookie-notice" aria-label="Browser storage preferences"><div><strong>{managing ? "Browser storage settings" : "Your browser preferences"}</strong><p>We use optional browser storage to remember your theme and whether you have seen the introduction. We do not currently use analytics or advertising cookies. <Link href="/privacy">Privacy and storage details</Link></p>{managing && <label className="cookie-toggle"><input type="checkbox" checked={functional} onChange={event => setFunctional(event.target.checked)} /> Remember theme and introduction on this device</label>}</div><div className="cookie-actions">{managing ? <><button type="button" onClick={() => save(functional ? "accepted" : "rejected")}>Save preferences</button><button type="button" onClick={() => setManaging(false)}>Cancel</button></> : <><button type="button" onClick={() => save("accepted")}>Accept All</button><button type="button" onClick={() => save("rejected")}>Reject Non-Essential</button><button type="button" onClick={() => setManaging(true)}>Manage Preferences</button></>}</div></aside>;
}
