/**
 * Only Google Calendar's secret iCal address is accepted. The server fetches whatever
 * link is saved, so keeping it to this one host means it can't be pointed anywhere else.
 * Safe to use in the browser: it only looks at the text.
 */
export function isSecretGoogleLink(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return false;
  }
  return (
    url.protocol === "https:" &&
    url.hostname === "calendar.google.com" &&
    url.port === "" &&
    url.username === "" &&
    url.password === "" &&
    /^\/calendar\/ical\/[^/]+\/private-[^/]+\/basic\.ics$/.test(url.pathname)
  );
}
