# From life fragments to a moment

Three bilingual homepage scenes use one shared live HTML/CSS phone illustration:
- Hero: existing evening-window photograph, dinner note and voice-note label.
- Quiet pieces: writing, cup-and-phone photograph and voice description; the editorial notebook photograph remains beside the phone.
- Family: existing family-table photograph and the familiar-voice / heard-again wording. The explicit relationship and private-sharing copy remain outside the animation.

A 16-second cycle begins with a photograph spanning the entire illustration column. After a brief hold, its width and top position interpolate slowly into the phone's photograph slot while the frame fades in. Writing and waveform follow, the completed scene holds, then fades out before the full-width photograph returns. The same image element is used throughout, preserving its aspect ratio. No generated screenshot substitutes for actual content. The outer stage reserves space; only the absolutely positioned photograph animates width/top, so adjacent content does not reflow. The static/reduced-motion version retains the compact completed layout.

One accessible pause/resume control is provided per scene. IntersectionObserver pauses offscreen cycles; document visibility pauses background tabs. Reduced-motion preference (including live changes), unavailable browser APIs, keep a completed static illustration when reduced motion is requested; disabled JavaScript or unavailable browser APIs keep the initial full-width photograph. Effects clean up observers and listeners on unmount. Screen readers receive one copy of the real scene content; decorative phone chrome and waveform bars are hidden from the accessibility tree.

The existing website has no playable audio samples. The waveform has no fake playback control or autoplay. The explanatory visual-illustration caption is removed at the user's request. This is a presentation change, not a new recording, family-sharing or purchase feature.

Validation: unit coverage for static fallback, preference changes, pause/resume, offscreen state and observer cleanup; bilingual browser checks at 320/390/768/1440px for scene count, overflow and assembled text/photo/footer overlap; static build, TypeScript, lint and existing page semantics. New Playwright cases cover both languages and reduced-motion mode.

## Large-photo refinement

Replaces the former 1.08x photograph scale with a genuinely full-column starting image. All three scenes share this change. A Playwright regression samples early, intermediate and completed animation frames at 320/768/1440px and checks decreasing image widths and viewport bounds. These new checks require execution on the updated branch; earlier results above describe the initial PR7 validation.

## Photograph-first loading and responsive controls
Server HTML starts in a full-width photograph poster state, with phone chrome, writing and waveform visually hidden. Hydration retains this poster until the image loads; only then can the observer-controlled cycle start. Reduced motion uses a completed static phone, including a CSS fallback before hydration. Pause/resume uses a 44px icon-only button with localized accessible name and tooltip; no explanatory caption is displayed.

Hero and Capture columns remain single-column through portrait/small-landscape tablets, becoming two-column at 1100px. Phone dimensions adapt to their illustration container, including split view; large desktop illustrations have a larger bounded maximum. Added regressions cover server/no-JavaScript paint, image readiness, icon-only controls and original-photo bounds across 320/390/768/1024/1180/1366/1440/1920/2560px.

New revision checks need execution on the updated branch. The local execution service remains unavailable, so previous green runs must not be interpreted as verification of these new changes.
