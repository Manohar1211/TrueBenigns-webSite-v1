import { API_CONFIG } from "../config/api.config";
import { normalizeSections } from "../utils/responseNormalizer";
const { baseURL: API_BASE_URL, timeout: API_TIMEOUT } = API_CONFIG;

/* -----------------------------------------------------
   Supported backend page endpoints
----------------------------------------------------- */

const SUPPORTED_PAGES = new Set([
  "company",
  "home",
  "about",
  "services",
  "pricing",
  "team",
  "events",
  "faqs",
  "our-story",
]);

export async function apiGet(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  const controller = new AbortController();
  const externalSignal = options.signal;

  const abortRequest = () => controller.abort();

  if (externalSignal?.aborted) {
    controller.abort();
  } else {
    externalSignal?.addEventListener("abort", abortRequest, { once: true });
  }

  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

  try {
    const url = `${API_BASE_URL}/${endpoint.replace(/^\/+/, "")}`;

    const response = await fetch(url, {
      method: "GET",

      headers: {
        Accept: "application/json",
      },

      credentials: "omit",

      cache: "no-store",

      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const result = await response.json();

    if (result?.success !== true) {
      throw new Error(result?.message || "Invalid API response.");
    }

    if (!Object.hasOwn(result, "data")) {
      throw new Error("API response data is missing.");
    }

    return result.data;
  } catch (error) {
    if (error.name === "AbortError") {
      if (externalSignal?.aborted) {
        throw error;
      }

      throw new Error("API request timed out.", { cause: error });
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);

    externalSignal?.removeEventListener("abort", abortRequest);
  }
}

/* -----------------------------------------------------
   Fetch complete website page
----------------------------------------------------- */

export async function fetchPage(page, options = {}) {
  if (!SUPPORTED_PAGES.has(page)) {
    throw new Error(`Unsupported CMS page: ${page}`);
  }

  const data = await apiGet(`/public/${page}`, options);

  if (
    data?.page !== page ||
    !data.sections ||
    typeof data.sections !== "object" ||
    Array.isArray(data.sections)
  ) {
    throw new Error("Invalid page content structure.");
  }

  return normalizeSections(data.sections);
}
