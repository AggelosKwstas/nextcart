export function parseActionError(
  error,
  fallback = "An unexpected error occurred"
) {
  if (!error) return fallback;

  if (typeof error === "string") {
    return error;
  }

  if (typeof error === "object") {
    const messages = Object.values(error).flat().filter(Boolean);
    return messages[0] || fallback;
  }

  return fallback;
}
