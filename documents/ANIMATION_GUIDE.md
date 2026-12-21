# Motion

App calls initializeAOS once per runtime. Its options set 750 ms, ease-out-cubic, a 45 pixel threshold and repeatable entry. AOS 2 removes the animation class when scrolling above a target. IntersectionObserver adds tb-above after a complete exit through the top so return scrolling also reveals content. A small margin limits edge flicker.

MutationObserver watches the main subtree for element changes and ResizeObserver tracks document size. They coalesce refresh requests into animation frames. Disconnected targets are removed and observers are cleaned up on teardown. If initialization fails, the absence of tb-motion keeps content visible.

Cards stagger by 100 ms across rows. Use data-aos on the outer wrapper and keep pointer transforms on the inner article. Tilt uses a 950 pixel perspective and a five degree limit. Mouse events are frame-limited. Scroll depth is capped. Counters run on intersection. Route changes use a 280 ms fade and translation. The hero advances every seven seconds unless hovered, focused, paused, hidden or in reduced motion. Testimonials advance manually.

Reduced motion overrides transitions, AOS visibility and image depth. Pointer tilt and count animation also check the media query. Test both directions after filtering, changing pages and expanding details.
