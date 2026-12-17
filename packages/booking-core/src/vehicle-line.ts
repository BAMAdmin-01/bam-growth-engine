/** The single string the Urable shop stores in its Vehicle field. */
export function yearMakeModelTrim(input: {
  year?: number | null;
  make?: string | null;
  model?: string | null;
  trim?: string | null;
}): string {
  return [input.year, input.make, input.model, input.trim]
    .map((part) => (part == null ? '' : String(part).trim()))
    .filter((part) => part.length > 0)
    .join(' ');
}
