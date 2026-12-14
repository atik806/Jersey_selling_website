/** Returns a copy of `params` with `key` set (or removed when value is empty). Resets pagination. */
export function withParam(params: URLSearchParams, key: string, value: string | null | undefined): URLSearchParams {
  const next = new URLSearchParams(params);
  if (value) next.set(key, value);
  else next.delete(key);
  if (key !== "page") next.delete("page");
  return next;
}

/** Toggles one value inside a comma-separated list param. */
export function toggleListParam(params: URLSearchParams, key: string, value: string): URLSearchParams {
  const current = (params.get(key) ?? "").split(",").filter(Boolean);
  const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
  return withParam(params, key, next.join(","));
}

export function hrefWith(basePath: string, params: URLSearchParams): string {
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}
