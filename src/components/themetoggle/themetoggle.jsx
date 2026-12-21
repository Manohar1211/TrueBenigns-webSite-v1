import { Sun, Moon } from "lucide-react";

import useTheme from "../../hooks/useTheme";

import "./themetoggle.css";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`tb-theme-toggle ${isDark ? "tb-theme-toggle--dark" : ""}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span className="tb-theme-icon tb-theme-sun">
        <Sun size={20} strokeWidth={1.8} />
      </span>

      <span className="tb-theme-icon tb-theme-moon">
        <Moon size={19} strokeWidth={1.8} />
      </span>
    </button>
  );
}
