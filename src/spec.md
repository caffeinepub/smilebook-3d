# Specification

## Summary
**Goal:** Add a reusable, site-wide “3D floating windows” UI effect that makes key content surfaces feel depth-layered and alive, while preserving readability and the existing medical glassmorphism theme.

**Planned changes:**
- Create a reusable floating-window treatment (component and/or utilities) that adds subtle perspective, hover tilt (on pointer devices), and a gentle idle float animation using transform-based motion.
- Apply the floating-window treatment across main user-facing pages (Home, About, Services, Contact) to primary content windows (e.g., section cards, service cards, testimonial cards, gallery items, major callouts) for an immersive, consistent feel.
- Add accessibility and performance safeguards: honor prefers-reduced-motion, ensure effects degrade gracefully on touch/mobile, and avoid scroll/interaction jank via GPU-friendly transforms.

**User-visible outcome:** The main public pages display content cards and sections as subtle 3D “floating windows” with gentle depth and motion, maintaining legibility and theme consistency, with reduced-motion and mobile-friendly behavior.
