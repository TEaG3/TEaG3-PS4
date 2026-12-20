# TEaG3 Arabic Web Edition

A standalone Arabic RTL web interface using the shared TEaG3 Ameer theme system.

## Tabs
- الرئيسية
- الألعاب
- التطبيقات
- الثيمات (seven themes)
- التحديثات وDLC
- التنزيلات
- الملفات
- البحث
- الإعدادات

## Run locally
Open `index.html` through a local static server. Service-worker offline caching requires HTTP(S).

## Scope and safety
The current catalog is demonstration data only. Queue actions save local UI state; they do not download files. Browser security prevents a website from browsing PS4 internal storage or USB devices. The web edition therefore does not claim to install PKG files or inspect console-installed titles.

Only user-owned backups, homebrew, freeware and content with permission should be added when a verified catalog/API is connected. No copyrighted game files or third-party download links are bundled.

## Native PS4 edition
The companion app source is in `../ps4-app/`. It targets the open PS4 build path in the pinned PS5 React framework source. The package build is separate and must pass CI before any PKG is called installable.
