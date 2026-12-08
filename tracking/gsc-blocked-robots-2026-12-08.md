# GSC Blocked by robots.txt (CAMYByAC) — 2026-12-08

- Affected: **1**
- URL: `https://zehnati.ir/wp-admin/*`

## Verdict
عمدی و درست است. `robots.txt` فعلی:

```
User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
```

پنل وردپرس نباید کرال/ایندکس شود. **هیچ تغییری لازم نیست.**

Validate Fix برای این باکت منطقی نیست — گوگل دوباره بلاک را می‌بیند و Failed می‌شود (و باید همین بماند).
