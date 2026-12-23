import { useState } from "react";
import { resolveImage } from "../utils/imageResolver";
import settings from "../data/settings.json";
export default function useImageFallback(source, fallback = settings.fallback) {
  const [failed, setFailed] = useState([]);
  const choices = [
    resolveImage(source),
    resolveImage(source?.fallback),
    resolveImage(fallback),
  ].filter(Boolean);
  const src = choices.find((url) => !failed.includes(url));
  return { src, onError: () => setFailed((previous) => [...previous, src]) };
}
