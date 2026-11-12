# Smoke test — STATIONARY.Grid

Is `STATIONARY.Grid` deployed? Written by `.apk.scripts/smoke.py` from the module's own shape; what each check means is in that script's header.

← [Wiki home](../README.md)

**❌ FAIL** — 2/3 checks, since 2026-11-12 00:16 EST

| Check | Target | Result | Detail |
|---|---|---|---|
| pushed | [APK.softapp.STATIONARY.Grid](https://github.com/LikeDotAudio/APK.softapp.STATIONARY.Grid.git) | ❌ | 1 commit(s) not pushed |
| web | [index.html](https://apk.audio/APK%3ASoftapps/STATIONARY/STATIONARY.Grid/index.html) | ✅ | HTTP 200 |
| app | `OS/Grid Paper` → `PODS/POD.THIN/Softapps/STATIONARY/STATIONARY.Grid/index.html` | ✅ | present |

Re-run: `python3 .apk.scripts/smoke.py PODS/POD.THIN/Softapps/STATIONARY/STATIONARY.Grid`

<!-- smoke:sig 2ca16217a717 since 2026-11-12 00:16 EST -->
