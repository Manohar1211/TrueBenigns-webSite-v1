import { fetchPage } from "./client";
export default (signal) => fetchPage("events", { signal });
