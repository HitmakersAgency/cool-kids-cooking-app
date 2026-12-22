const FR: [number, string][] = [[0.25, '1/4'], [0.33, '1/3'], [0.5, '1/2'], [0.67, '2/3'], [0.75, '3/4']];

export function fmt(v: number): string {
  const w = Math.floor(v + 1e-6);
  const f = Math.round((v - w) * 100) / 100;
  const hit = FR.find(([k]) => Math.abs(f - k) < 0.05);
  if (!hit && f > 0.05) return String(Math.round(v * 10) / 10);
  if (w) return hit ? `${w} ${hit[1]}` : String(w);
  return hit ? hit[1] : '0';
}

/** Multiply the leading amount of an ingredient line ("1 1/2 cups flour" x2 -> "3 cups flour"). */
export function scale(line: string, x: number): string {
  if (x === 1) return line;
  return line.replace(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)(?=\s|-|$)/, (m) => {
    let v = 0;
    for (const p of m.trim().split(/\s+/)) {
      if (p.includes('/')) {
        const [a, b] = p.split('/');
        v += Number(a) / Number(b);
      } else v += Number(p);
    }
    return fmt(v * x);
  });
}

/** Seconds for the first time mentioned in a step ("Bake 10 to 12 minutes" -> 600). */
export function timerSecs(step: string): number {
  const m = step.match(/(\d+(?:\.\d+)?)(?:\s*(?:to|-|–)\s*\d+(?:\.\d+)?)?\s*(seconds?|secs?|minutes?|mins?|hours?|hrs?)\b/i);
  if (!m) return 0;
  const u = m[2][0].toLowerCase();
  return Math.round(Number(m[1]) * (u === 's' ? 1 : u === 'm' ? 60 : 3600));
}

export const clock = (s: number) => {
  const left = Math.max(0, s);
  return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
};
