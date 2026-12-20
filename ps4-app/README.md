# TEaG3 Arabic PS4 edition

This is an independent native PS4 homebrew UI, not a modification of Jobee'sLair's closed-source PKG.

## Tabs
- الرئيسية
- الألعاب
- التطبيقات
- الثيمات
- التحديثات وDLC
- التنزيلات
- الملفات
- البحث
- الإعدادات

The current native UI uses demonstration catalog entries. The queue and filters are UI state only. Native filesystem access, installed-title discovery, real catalog APIs, download/install services, updates and DLC are not yet connected or claimed to work.

## Build basis

The build uses the PS4-capable source at:

- https://github.com/JVK3R/ps5-react
- tag: `jobeeslair-ps4-v0.1.6`
- pinned commit: `1c2436486223c6728dad59d1f92494c28ed11c72`
- framework license: GPL-3.0-or-later with its attribution-preservation term.

The source is checked out by the GitHub Actions workflow; it is not copied into this repository. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## Package profile

- PS4 title ID: `TEAG00001` (provisional; verify it does not collide with an installed title before installing).
- Display: 1920×1080.
- Arabic shaping: framework runtime font `arabic`.
- Package type: OpenOrbis fake PKG for GoldHEN homebrew installation, not a retail-signed Sony package.

## Build

The workflow `.github/workflows/build-teag3-ps4.yml` checks out the pinned framework, installs the OpenOrbis PS4 toolchain v0.5.4, and runs:

```sh
python3 tools/build_ps4.py \
  --app-dir "$GITHUB_WORKSPACE/teag3/ps4-app" \
  --toolchain "$OO_PS4_TOOLCHAIN" \
  --llvm /usr/lib/llvm-18/bin \
  --network sce
```

A PKG is considered available only after the workflow produces the artifact and the package is checked on a real PS4 with GoldHEN. A successful compile alone is not proof of runtime compatibility.
