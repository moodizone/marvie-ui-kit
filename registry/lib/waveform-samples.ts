/** Turns any number of samples into `count` bars. Each bar is the loudest sample it stands for. */
export function resample(samples: number[], count: number) {
  if (samples.length === 0) return Array.from({ length: count }, () => 0);

  return Array.from({ length: count }, (_, i) => {
    const from = Math.floor((i * samples.length) / count);
    const to = Math.max(Math.floor(((i + 1) * samples.length) / count), from + 1);
    return Math.min(Math.max(...samples.slice(from, to), 0), 1);
  });
}

/** "4:20" for 260 seconds. */
export function formatDuration(seconds: number) {
  const whole = Math.max(Math.round(seconds), 0);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
