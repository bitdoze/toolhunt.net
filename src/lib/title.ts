/** Splits "Name - Tagline" and "Name: tagline" titles so lists can lead with the name. */
export function splitTitle(title: string): { name: string; tagline: string } {
  const match = title.match(/^(.+?)(?:\s+[-–—]\s+|:\s+)(.+)$/);
  return match
    ? { name: match[1].trim(), tagline: match[2].trim() }
    : { name: title.trim(), tagline: '' };
}
