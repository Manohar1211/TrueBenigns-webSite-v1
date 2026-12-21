# Architecture

main.jsx mounts BrowserRouter, ThemeProvider and ErrorBoundary. App initializes AOS. MainLayout retains the skip link, progress indicator, footer and back-to-top control. The navbar and page subtree remount on pathname changes to close dialogs, clear filters and restart the entrance transition.

AppRoutes loads Home immediately. Directory and Information load through React.lazy under Suspense. Directory handles optional slugs for services, team and events. Unknown records and unmatched paths share NotFound. Information selects informational pages. Story uses the chapter paths in ourstory.json.

JSON imports are static build inputs. Finder owns search and category state, then passes matching rows to Cards or Accordion. Cards uses iconMapper for a controlled set of Lucide exports. Schedule formats ISO dates in Indian Standard Time. Form uses FormData in memory and clears the confirmation timer on unmount. Native dialogs handle focus containment and return.

ThemeContext reads tb-theme, falls back to system preference and updates the root attribute and browser color. The head bootstrap mirrors this before React loads. Storage failures leave in-memory switching available. SmartImage supplies an SVG when a source fails. A rendering failure offers retry and home recovery. Invalid JSON fails the build and must be corrected at source.
