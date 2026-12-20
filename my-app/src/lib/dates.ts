const IST_OFFSET_MIN = 330;

export function monthRange(
  year: number,
  month: number,
  offsetMin = IST_OFFSET_MIN,
) {
  const start = new Date(Date.UTC(year, month - 1, 1) - offsetMin * 60_000);
  const end = new Date(Date.UTC(year, month, 1) - offsetMin * 60_000);
  return { start, end };
}
