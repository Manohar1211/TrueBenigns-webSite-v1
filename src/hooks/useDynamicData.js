import { createContext, useContext } from "react";
export const WebsiteDataContext = createContext(null);
export default function useDynamicData() {
  return useContext(WebsiteDataContext);
}
