const countFormatter = new Intl.NumberFormat("id-ID");
const compactFormatter = new Intl.NumberFormat("id-ID", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatCount(value: number | null): string {
  if (value === null) {
    return "Pending";
  }

  return countFormatter.format(value);
}

export function formatCompact(value: number | null): string {
  if (value === null) {
    return "Pending";
  }

  return compactFormatter.format(value);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}
