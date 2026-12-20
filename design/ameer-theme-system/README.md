# TEaG3-PS4 — Ameer Theme System

Standalone theme package and Arabic preview for TEaG3-PS4.

IMPORTANT: the inspected repository currently contains release assets and documentation, not the PS4 application's UI source. These files do not modify the original PKG, its closed-source JoUI engine, store functions, downloads, or installation flows. Integration requires authorized UI source or a supported theming interface from the application maintainer.

## Included themes

1. Ameer — default identity with the exact approved brand palette.
2. Cyberpunk — Night City inspired.
3. Red Dead — western earth, copper, leather and sand.
4. The Last of Us — olive, stone and muted natural colors.
5. Horizon — teal, machine charcoal and warm orange.
6. Ghost of Tsushima — charcoal, crimson, aged gold and ivory.
7. Assassin's Creed Mirage — deep blue, teal and aged gold.

## Files

- theme-system.css: semantic color tokens and seven palettes.
- theme-manager.js: dependency-free selection, local persistence, color overrides and reset.
- preview.html: Arabic RTL preview with keyboard and basic DualShock-style gamepad navigation.

## Preview and validation

Open preview.html in a modern browser. Select a theme, adjust the primary and secondary accent colors, reload, and verify persistence. Use keyboard arrows and Enter, or a connected controller's D-pad and Cross button.

## Integration contract

Application components should consume semantic aliases: --app-bg, --app-surface, --app-accent, --app-accent-secondary, --app-text, --app-muted and --app-border. Do not hard-code theme-specific colors in individual screens. Keep status colors semantically distinct from decorative accents. Keep the Ameer logo, product name, navigation structure and store behavior independent from the active palette.

## Required before native integration

- Test on the actual PS4 browser/runtime and target firmware.
- Confirm localStorage availability and controller focus behavior.
- Check contrast and readability at TV viewing distance.
- Integrate only when the actual UI source or supported theming API is available.
- Re-test store browsing, search, downloads, queue and installation after integration.
