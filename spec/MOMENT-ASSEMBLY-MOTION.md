# From life fragments to a moment

Three bilingual homepage scenes use one shared live HTML/CSS phone illustration:
- Hero: existing evening-window photograph, dinner note and voice-note label.
- Quiet pieces: writing, cup-and-phone photograph and voice description; the editorial notebook photograph remains beside the phone.
- Family: existing family-table photograph and the familiar-voice / heard-again wording. The explicit relationship and private-sharing copy remain outside the animation.

A 16-second cycle reveals writing, photograph and waveform, gently settles them into a fading-in phone frame, holds the assembled view, then fades back to repeat. No generated screenshot substitutes for the actual scene content. Layout space stays reserved and only opacity/transform animate.

One accessible pause/resume control is provided per scene. IntersectionObserver pauses offscreen cycles; document visibility pauses background tabs. Reduced-motion preference (including live changes), unavailable browser APIs, and disabled JavaScript keep a completed static illustration. Effects clean up observers and listeners on unmount. Screen readers receive one copy of the real scene content; decorative phone chrome and waveform bars are hidden from the accessibility tree.

The existing website has no playable audio samples. The waveform remains explicitly identified as visual sound illustration; no fake playback control or autoplay is added. This is a presentation change, not a new recording, family-sharing or purchase feature.

Validation: unit coverage for static fallback, preference changes, pause/resume, offscreen state and observer cleanup; bilingual browser checks at 320/390/768/1440px for scene count, overflow and assembled text/photo/footer overlap; static build, TypeScript, lint and existing page semantics. New Playwright cases cover both languages and reduced-motion mode.
