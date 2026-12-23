import images from "../data/images";
import { API_CONFIG } from "../config/api.config";

export function resolveImage(input) {
  const value = input?.src ?? input?.url ?? input;
  if (typeof value !== "string") return "";
  if (Object.hasOwn(images, value)) return images[value].src;
  if (/^\/?uploads\//.test(value))
    return API_CONFIG.baseURL
      ? new URL("/" + value.replace(/^\//, ""), API_CONFIG.baseURL).href
      : "";
  if (/^data:image\//i.test(value)) return value;
  return safeUrl(value) ?? "";
}

export function safeUrl(value) {
  if (typeof value !== "string") return;
  try {
    const url = new URL(value, "https://example.org");
    if (["http:", "https:", "tel:", "mailto:"].includes(url.protocol))
      return value;
  } catch {
    return;
  }
}
