export function getSubdomain(): string | null {
  const host = window.location.host;
  const parts = host
    .split(".")
    .slice(0, host.includes("localhost") ? -1 : -2);

  return parts[0] ?? null;
}
