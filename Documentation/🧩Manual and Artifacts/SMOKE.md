# Smoke test — STATIONARY.Grid

Is `STATIONARY.Grid` deployed? Written by `.apk.scripts/smoke.py` from the module's own shape; what each check means is in that script's header.

← [Wiki home](../README.md)

**✅ PASS** — 3/3 checks, since 2026-11-12 00:40 EST

| Check | Target | Result | Detail |
|---|---|---|---|
| pushed | [APK.softapp.STATIONARY.Grid](https://github.com/LikeDotAudio/APK.softapp.STATIONARY.Grid.git) | ✅ | HEAD is on origin |
| web | [index.html](https://apk.audio/APK%3ASoftapps/STATIONARY/STATIONARY.Grid/index.html) | ✅ | HTTP 200 |
| app | `OS/Grid Paper` → `PODS/POD.THIN/Softapps/STATIONARY/STATIONARY.Grid/index.html` | ✅ | present |

Re-run: `python3 .apk.scripts/smoke.py PODS/POD.THIN/Softapps/STATIONARY/STATIONARY.Grid`

<!-- smoke:sig 9b6158876b41 since 2026-11-12 00:40 EST -->
