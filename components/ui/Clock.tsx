"use client";

import { useEffect, useState } from "react";

type Props = {
  timeZone: string;
  className?: string;
  seconds?: boolean;
};

function format(timeZone: string, seconds: boolean) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: seconds ? "2-digit" : undefined,
    hour12: false,
  }).format(new Date());
}

export function Clock({ timeZone, className, seconds = false }: Props) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format(timeZone, seconds));
    tick();
    const id = window.setInterval(tick, seconds ? 1000 : 10_000);
    return () => window.clearInterval(id);
  }, [timeZone, seconds]);

  return (
    <time className={className} suppressHydrationWarning>
      {time ?? (seconds ? "--:--:--" : "--:--")}
    </time>
  );
}
