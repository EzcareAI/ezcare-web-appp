type NextNotificationParams = {
  time: string | null;
  timezone?: string | null;
  now?: Date;
};

const VALID_TIME = /^\d{2}:\d{2}$/;

function toZonedDate(source: Date, timezone: string) {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const parts = formatter.formatToParts(source).reduce<Record<string, string>>((acc, part) => {
      if (part.type !== "literal") {
        acc[part.type] = part.value;
      }
      return acc;
    }, {});

    return new Date(
      Date.UTC(
        Number(parts.year),
        Number(parts.month) - 1,
        Number(parts.day),
        Number(parts.hour),
        Number(parts.minute),
        Number(parts.second)
      )
    );
  } catch {
    // Fall back to the provided date if the timezone is invalid/unsupported.
    return new Date(source);
  }
}

export function computeNextNotificationTime({ time, timezone = "UTC", now = new Date() }: NextNotificationParams) {
  if (!time || !VALID_TIME.test(time)) return null;
  const [hours, minutes] = time.split(":").map((part) => Number.parseInt(part, 10));
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null;

  const current = toZonedDate(now, timezone || "UTC");
  const candidate = new Date(current);
  candidate.setUTCHours(hours, minutes, 0, 0);

  if (candidate.getTime() <= current.getTime()) {
    candidate.setUTCDate(candidate.getUTCDate() + 1);
  }

  return candidate.toISOString();
}
