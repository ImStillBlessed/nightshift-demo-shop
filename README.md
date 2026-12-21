# Night Shift Demo Shop

A small Next.js 14 storefront (App Router) used as the **target repo** for the
[Night Shift crew](https://github.com/ImStillBlessed/nightshift) — an Omega agent team that patches CVEs and pays down
SonarQube tech debt overnight.

Its dependencies are pinned to versions with **known vulnerabilities on purpose**:

| Package | Pinned | Example advisories |
| --- | --- | --- |
| `next` | 14.1.0 | CVE-2025-29927 (middleware auth bypass), CVE-2024-34351 (SSRF), CVE-2024-46982 (cache poisoning) |
| `axios` | 1.6.0 | CVE-2024-39338 (SSRF), CVE-2025-27152 |
| `lodash` | 4.17.20 | CVE-2021-23337 (command injection) |
| `clsx` | 1.2.1 | none — outdated but safe, so the crew should leave it alone |

`lib/cart.mjs` and `lib/shipping.mjs` also carry deliberate code smells for SonarQube to find.

```bash
npm install
npm test
npm run build
npm run dev
```

Do not deploy this app: it exists to be fixed.

## Licence

Apache-2.0, see [LICENSE](LICENSE).
