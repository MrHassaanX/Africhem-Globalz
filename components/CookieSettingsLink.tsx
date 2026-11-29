"use client";
export function CookieSettingsLink() { return <button type="button" className="cookie-settings-link" onClick={() => window.dispatchEvent(new Event("africhem-cookie-settings"))}>Cookie Settings</button>; }
