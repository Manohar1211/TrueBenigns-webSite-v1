const env = import.meta.env;
const base = env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");
function milliseconds(input, fallback) {
  const n = Number(input);
  return Number.isInteger(n) && n > 0 && n <= 2147483647 ? n : fallback;
}
export const API_CONFIG = Object.freeze({
  baseURL: /^https?:\/\//i.test(base) && URL.canParse(base) ? base : "",
  timeout: milliseconds(env.VITE_API_TIMEOUT, 10000),
  interval: milliseconds(env.VITE_API_REFRESH_INTERVAL, 60000),
});
