# Waypoint Deployment Log

This file tracks what changed in each production rollout so the Git history and the shipped product stay easy to audit.

## 2026-04-19

### Production rollout: Multilingual interface support
- Added working language switching across the shared UI shell.
- Localized the homepage journey guide, terms gate, policy tracker, processing dashboard, update cards, and page intros.
- Added support for English, Spanish, Simplified Chinese, Traditional Chinese, Hindi, and Arabic.
- Clarified that some source-driven mock summaries remain in English while the interface follows the selected language.

### Production rollout: UX polish for readability and mobile fit
- Improved terms dialog readability with higher-contrast surfaces and darker body text.
- Tightened the header controls so translated layouts and mobile widths stay contained.
- Simplified the day/night toggle presentation to prevent overflow in the header banner.
- Removed the hero badge so the first screen feels cleaner and avoids awkward text wrapping.
- Kept the mobile design tighter overall to reduce visual clutter.
