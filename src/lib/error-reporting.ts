type ClientErrorContext = Record<string, unknown>;

export function reportClientError(error: unknown, context: ClientErrorContext = {}) {
  if (typeof window === "undefined") return;

  console.error("Client error", {
    error,
    source: "react_error_boundary",
    route: window.location.pathname,
    ...context,
  });
}
