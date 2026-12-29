export function matchCasing(source: string, target: string): string {
  if (source.length === 0 || target.length === 0) {
    return target;
  }
  const letters = source.replace(/[^A-Za-z]/g, "");
  if (letters.length > 1 && letters === letters.toUpperCase()) {
    return target.toUpperCase();
  }
  const first = source[0];
  if (first && first === first.toUpperCase() && first !== first.toLowerCase()) {
    return target[0]!.toUpperCase() + target.slice(1);
  }
  return target.toLowerCase();
}
