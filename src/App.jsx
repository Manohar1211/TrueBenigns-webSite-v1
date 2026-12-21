import { useEffect } from "react";

import AppRoutes from "./routes/AppRoutes";

import initializeAOS from "./utils/initializeAOS";

import "./App.css";

export default function App() {
  useEffect(() => {
    return initializeAOS();
  }, []);

  return <AppRoutes />;
}
