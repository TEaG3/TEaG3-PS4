# TEaG3 — Arabic Theme Preview and Theme System

This folder contains a standalone Arabic RTL theme preview and reusable color tokens for the TEaG3 visual identity.

## Theme collection

1. Ameer — default brand palette.
2. Cyberpunk — Night City inspired.
3. Red Dead Redemption 2 — western earth, copper, leather and sand.
4. The Last of Us — olive, stone and muted natural colors.
5. Horizon — teal, machine charcoal and warm orange.
6. Ghost of Tsushima — charcoal, crimson, aged gold and ivory.
7. Assassin's Creed Mirage — deep blue, teal and aged gold.

## Files

- `theme-system.css`: semantic color tokens and seven palettes.
- `theme-manager.js`: theme selection, local persistence, color overrides and reset.
- `preview.html`: Arabic RTL preview with keyboard and basic DualShock navigation.
- `test-theme-manager.cjs`: dependency-free Node.js regression tests.

## Preview and checks

Open `preview.html` in a browser. Select each theme, adjust the primary and secondary accent colors, reload the page, and verify persistence. Keyboard arrow navigation, Enter, and the DualShock D-pad/Cross are supported in the preview implementation.

Run the regression tests with Node.js 22 or later:

```sh
node --check design/ameer-theme-system/theme-manager.js
node design/ameer-theme-system/test-theme-manager.cjs
```

GitHub Actions runs these checks automatically when the theme files change in a pull request or push.

## Integration boundary

The inspected repository contains release assets and documentation, not the PS4 application's UI source. These files do not modify the original PKG or its closed-source JoUI engine. Native integration requires authorized UI source or a supported theming interface from the application maintainer.

## Integration contract

Application components should consume semantic aliases: `--app-bg`, `--app-surface`, `--app-accent`, `--app-accent-secondary`, `--app-text`, `--app-muted` and `--app-border`. Keep the TEaG3 name and logo, navigation structure, and store behavior independent from the active palette.

## Required before native integration

- Test on the actual PS4 browser/runtime and target firmware.
- Confirm localStorage availability and physical controller focus behavior.
- Check contrast and readability at TV viewing distance.
- Integrate only when the actual UI source or supported theming API is available.
- Re-test store browsing, search, downloads, queue and installation after integration.
