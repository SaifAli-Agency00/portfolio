/** Lower-cases a service name for use mid-sentence, but keeps names like WordPress, SEO, GA4 and Karachi as written. */
export function midSentence(name: string): string {
  const first = name.split(" ")[0];
  return /^[A-Z][a-z]+$/.test(first) ? name.charAt(0).toLowerCase() + name.slice(1) : name;
}
