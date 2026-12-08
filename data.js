/* دادهٔ آنالیز SEO ذهن آتی — به‌روز: 2026-12-08 / audit+GSC indexing */
window.ZEHNATI_SEO = {
  meta: {
    brand: "ذهن آتی",
    domain: "https://zehnati.ir/",
    manager: "دکتر زهرا جعفری",
    updatedAt: "2026-12-08",
    updatedAtFa: "۱۷ آذر ۱۴۰۵",
    phase: 7,
    phaseLabel: "فاز ۷ — ماه ۷: تثبیت ایندکس + CTR لید",
    week: 1,
    month: 7,
    planStartFa: "۱۴۰۵/۰۴/۲۰",
    planStartLabel: "۲۰ تیر ۱۴۰۵",
    planEndFa: "۱۴۰۵/۱۱/۱۹",
    planEndLabel: "۱۹ بهمن ۱۴۰۵",
    planMonths: 7,
    planWeeks: 30,
    planNote: "قرارداد ۷ ماهه — فاز ۰ پیش‌نیاز · فاز ۱–۷ = ماه ۱ تا ۷ · پوشش ۲۰۶ کیورد",
    keywordTotal: 206,
  },
  seoLeadBrief: {
    lead_bottlenecks_2026_11_02: "✅ گلوگاه لید ۲۰۲۶-۱۱-۰۲: CTR meta ۹/۹ · CTA ۱۱ · غیربرند ۱۶ · ریدایرکت ۸ · IndexNow ✓",
    verdict: "۱۲/۸ آدیت ۷۳/۱۰۰ · GSC 3m ≈۱۵٫۹K کلیک · CTR ۱۴٫۵٪ · پوز ۸٫۵ · ایندکس لایو ≈۱٫۰۵K / Not ۴۸۸ — بحران ایندکس جمع شده؛ گلوگاه الان لید/CTR است نه تکنیکال.",
    updatedAt: "2026-12-08",
    updatedAtFa: "۱۷ آذر ۱۴۰۵",
    source: "Full audit 2026-12-08 + GSC Page indexing triage (noindex/404/Discovered/Crawled/Redirect/robots)",
    note: "امروز: noindex تصادفی ۰ (فقط auth/documents/growth) · ۴۰۴ زنده ۰ · Discovered۴۵ Validate · Crawled۸۰ عمدتاً feed/مدیا · Redirect۴۲ عمدتاً alias · robots فقط wp-admin · انگیزشی ۲۰۰ شد · موبایل هوم/رضایت پس از LiteSpeed/Loop رفع شد.",
    status: [
      { label: "آدیت زنده ۱۲/۸", value: "۷۳/۱۰۰ · tech۷۸ · onpage۷۹ · content۵۷ · local۷۴", tone: "ok" },
      { label: "GSC Performance (xlsx ۱۱/۱۷)", value: "۱۵٬۹۱۴ کلیک · ۱۰۹K نمایش · CTR ۱۴٫۵٪ · پوز ۸٫۵", tone: "ok" },
      { label: "Indexed / Not (GSC UI ۱۲/۸)", value: "≈۱٫۰۵K / ۴۸۸", tone: "ok" },
      { label: "Validate ایندکس امروز", value: "noindex·۴۰۴·Discovered·Crawled·Redirect Started", tone: "ok" },
      { label: "noindex لایو", value: "۳ عمدی (auth/documents/growth)", tone: "ok" },
      { label: "WoW", value: "کلیک −۲٫۲٪ · نمایش +۱۱٫۸٪", tone: "warn" },
    ],
    leadGaps: [
      {
        title: "CTR عقب‌تر از رشد نمایش",
        detail: "نمایش +۱۱٫۸٪ ولی کلیک −۲٫۲٪ — هاب مشاوره و چند لندینگ P0 هنوز CTR ضعیف نسبت به رتبه دارند.",
      },
      {
        title: "محتوا / عمق (امتیاز ۵۷)",
        detail: "لندینگ‌های تجاری آماده‌اند؛ لایهٔ بلاگ/ستون هنوز از نظر E-E-A-T و لینک به لید کامل نیست. هوم بدون H1 قابل‌تشخیص در اسکرپر.",
      },
      {
        title: "کرال‌باجت روی feed و پادکست",
        detail: "از ۸۰ Crawled-not-indexed حدود ۴۶ feed و ۳۳ مدیا/JS است — ایندکس‌نشدنشان درست است؛ نباید Validate را با Pass اشتباه گرفت.",
      },
    ],
    priorities: [
      {
        rank: 1,
        title: "تبدیل نمایش → کلیک روی P0",
        why: "گلوگاه لید بعد از پاکسازی ایندکس",
        do: [
          "رصد CTR هفتگی هاب مشاوره / قیمت / اصفهان / تهران / آنلاین",
          "تقویت snippet و CTA جلسه رایگان بدون استافینگ",
          "لینک داخلی از بلاگ‌های پرکلیک → هاب/قیمت",
        ],
      },
      {
        rank: 2,
        title: "رصد Validateهای امروز",
        why: "Started روی چند باکت — نتیجه طی روزها می‌آید",
        do: [
          "noindex: انتظار Pass برای صفحات محتوا · Fail فقط برای auth/growth",
          "۴۰۴: انتظار Pass برای مسیرهای ۳۰۱‌شده · Fail محتمل برای wp-content/*",
          "Redirect/Crawled: بیشتر alias/feed — Failed طبیعی است",
        ],
      },
      {
        rank: 3,
        title: "محتوا و H1 هوم",
        why: "content ۵۷ · هوم H1=۰ در آدیت",
        do: [
          "یک H1 واضح روی هوم (Elementor)",
          "عمق بیشتر روی ستون‌های تجاری ضعیف‌کلیک",
        ],
      },
      {
        rank: 4,
        title: "موبایل / کش",
        why: "هوم موبایل با LiteSpeed stale شکسته بود",
        do: [
          "قبل از روشن‌کردن دوباره LiteSpeed: Purge All + تست موبایل",
          "Loop Grid رضایت (۱۴۴۷۶) CSS را پایدار نگه دار",
        ],
      },
      {
        rank: 5,
        title: "نگهداری ایندکس",
        why: "پایه فنی تمیز شد",
        do: [
          "noindex تصادفی نگذار · auth/documents/growth عمدی بمانند",
          "بدون Request indexing انبوه برای صفحات نازک/دانشجو",
        ],
      },
    ],
  },
  gscPagesOverview2026_12_08: {
    checkedAt: "2026-12-08",
    lastUpdate: "2026-12-04",
    indexed: 1050,
    notIndexed: 488,
    reasons: {
      "noindex": 286,
      "discovered_not_indexed": 45,
      "crawled_not_indexed": 80,
      "404": 30,
      "redirect": 42,
      "redirect_error": 1,
      "canonical_alternate": 2,
      "403": 1,
      "robots": 1,
      "5xx": 0
    },
    validationsStarted: [
      "noindex (CAMYCCAC)",
      "404 (CAMYDSAC)",
      "discovered (CAMYFiAC)",
      "crawled (CAMYFyAC)",
      "page_with_redirect (CAMYCyAC)"
    ],
    liveNoindexKeep: ["/auth/", "/documents/", "/growth/"],
    notes: "robots=wp-admin only intentional · انگیزشی restored 200 · feeds/media dominate Crawled NI"
  },
  gscPagesOverview2026_11_17: {
    checkedAt: "2026-11-17",
    lastUpdate: "2026-11-13",
    indexed: 743,
    notIndexed: 741,
    reasons: {
      "redirect": 34,
      "canonical_alternate": 2,
      "403": 1,
      "robots": 1,
      "crawled_not_indexed": 120,
      "discovered_not_indexed": 118,
      "noindex": 434,
      "404": 29,
      "redirect_error": 1,
      "5xx": 0
    },
    deltaVs2026_11_14: {
      indexed: "+162",
      notIndexed: "-162",
      crawled: "193→120",
      discovered: "128→41",
      noindex: "437→436",
      "5xx": "1→0"
    },
  },
  gscUrgent2026_11_14: {
    checkedAt: "2026-11-14",
    sourceUrl: "https://search.google.com/search-console/index/drilldown?resource_id=https://zehnati.ir/&item_key=CAMYCCAC",
    issue: "Excluded by ‘noindex’ tag",
    affected: 437,
    lastUpdate: "2026-11-09",
    validation: {
      status: "started",
      started: "2026-11-14",
      pending: 437,
      failedCount: 0,
    },
    triage: {
      scannedPublish: 1336,
      liveNoindex: 9,
      keep: ["auth", "documents", "growth"],
      cleared: 6,
      report: "SEO/05-tracking/pending-noindex-triage-2026-11-14.md",
    },
    failedExamplesFixed: [
      "https://zehnati.ir/امیرمحمد-محمدی/",
      "https://zehnati.ir/محمد-عباسپور/",
      "https://zehnati.ir/رادمهر-کارستانی/",
      "https://zehnati.ir/آیلین-آخوندی/",
      "https://zehnati.ir/پارمیدا-پاریزی/",
      "https://zehnati.ir/امیرحسین-نقی-زاده/",
      "https://zehnati.ir/ستایش-جعفری-2/",
      "https://zehnati.ir/هانیه-محمدی/",
      "https://zehnati.ir/آنیل-اصغری-2/",
      "https://zehnati.ir/پریا-حبیبی-2/",
    ],
    actionDone: "اولویت۱–۳: noindex+۴۰۴ triage · Indexed۴۵۹ · ۴۰۴ Validate started · Redirect error نمونه الان سالم",
    nextManual: "منتظر کرال Validateها · بعد: تقویت P0 برای Discovered/Crawled (بدون request انبوه)",
    pagesOverview2026_11_14: {
      indexed: 459,
      notIndexed: 828,
      reasons: {
        "404": 30,
        "redirect": 34,
        "canonical_alternate": 2,
        "5xx": 1,
        "403": 1,
        "robots": 1,
        "crawled_not_indexed": 193,
        "discovered_not_indexed": 128,
        "noindex": 437,
        "redirect_error": 1
      },
      fixed404: {
        failedUrl: "https://zehnati.ir/کارنامه-ها/",
        action: "301 → /انتخاب-رشته/",
        validation: "started 2026-11-14 · pending 30 · failed 0"
      },
      redirectErrorSample: "https://zehnati.ir/برنامه-ریزی-کنکور → 301 slash → 200 (سالم)",
      ignoreGlobs: ["wp-content/themes/*", "wp-content/plugins/*", "wp-content/uploads/*"]
    },
  },
  dailyHealth: {
    checkedAt: "2026-10-22T15:52:17+03:30",
    checkedAtFa: "۲۰۲۶-۱۰-۲۲ · ۱۵:۵۲",
    status: "ok",
    summaryFa: "۱۳/۱۳ صفحه 200 · robots+sitemap OK · سالم",
    pagesOk: 13,
    pagesTotal: 13,
    robotsOk: true,
    sitemapOk: true,
    alerts: [],
  },
  wpOrganic: {
    "ok": true,
    "updatedAt": "2026-10-22T15:52:20+03:30",
    "updatedAtFa": "۱۴۰۵/۰۷/۳۰ · ۱۵:۵۲",
    "category": {
      "name": "مقالات",
      "slug": "blogs",
      "total": 220
    },
    "totals": {
      "optimizedAllTime": 51,
      "remaining": 169,
      "runsAllTime": 58,
      "optimizedToday": 1,
      "runsToday": 1
    },
    "daily": [
      {
        "date": "2026-10-22",
        "dateFa": "۱۴۰۵/۰۷/۳۰",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-22T15:52:20+03:30",
            "atFa": "۱۴۰۵/۰۷/۳۰ · ۱۵:۵۲",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7769,
                "title": "رتبه زیر ۱۰۰۰ با پایه درسی ضعیف",
                "link": "https://zehnati.ir/%da%a9%d8%b3%d8%a8-%d8%b1%d8%aa%d8%a8%d9%87-%d8%b2%db%8c%d8%b1-%db%b1%db%b0%db%b0%db%b0-%d8%a8%d8%a7-%d9%be%d8%a7%db%8c%d9%87-%d8%af%d8%b1%d8%b3%db%8c-%d8%b6%d8%b9%db%8c%d9%81/",
                "issuesBefore": [
                  "image_alt_no_keyword"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-21",
        "dateFa": "۱۴۰۵/۰۷/۲۹",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-21T15:30:15+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۹ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7681,
                "title": "کنکور فرهنگیان؛ راهنمای مسیر",
                "link": "https://zehnati.ir/farhangian/",
                "issuesBefore": [
                  "image_alt_no_keyword",
                  "low_seo_score"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی",
                  "امتیاز SEO پایین"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-20",
        "dateFa": "۱۴۰۵/۰۷/۲۸",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-20T15:30:14+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۸ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7769,
                "title": "رتبه زیر ۱۰۰۰ با پایه درسی ضعیف",
                "link": "https://zehnati.ir/%da%a9%d8%b3%d8%a8-%d8%b1%d8%aa%d8%a8%d9%87-%d8%b2%db%8c%d8%b1-%db%b1%db%b0%db%b0%db%b0-%d8%a8%d8%a7-%d9%be%d8%a7%db%8c%d9%87-%d8%af%d8%b1%d8%b3%db%8c-%d8%b6%d8%b9%db%8c%d9%81/",
                "issuesBefore": [
                  "image_alt_no_keyword"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-19",
        "dateFa": "۱۴۰۵/۰۷/۲۷",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-19T15:30:07+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۷ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7681,
                "title": "کنکور فرهنگیان؛ راهنمای مسیر",
                "link": "https://zehnati.ir/farhangian/",
                "issuesBefore": [
                  "image_alt_no_keyword",
                  "low_seo_score"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی",
                  "امتیاز SEO پایین"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-18",
        "dateFa": "۱۴۰۵/۰۷/۲۶",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 2,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-18T15:30:07+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۶ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 2,
            "optimized": 2,
            "results": [
              {
                "postId": 7681,
                "title": "کنکور فرهنگیان؛ راهنمای مسیر",
                "link": "https://zehnati.ir/farhangian/",
                "issuesBefore": [
                  "image_alt_no_keyword",
                  "low_seo_score"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی",
                  "امتیاز SEO پایین"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              },
              {
                "postId": 7769,
                "title": "رتبه زیر ۱۰۰۰ با پایه درسی ضعیف",
                "link": "https://zehnati.ir/%da%a9%d8%b3%d8%a8-%d8%b1%d8%aa%d8%a8%d9%87-%d8%b2%db%8c%d8%b1-%db%b1%db%b0%db%b0%db%b0-%d8%a8%d8%a7-%d9%be%d8%a7%db%8c%d9%87-%d8%af%d8%b1%d8%b3%db%8c-%d8%b6%d8%b9%db%8c%d9%81/",
                "issuesBefore": [
                  "image_alt_no_keyword"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-17",
        "dateFa": "۱۴۰۵/۰۷/۲۵",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 3,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-17T15:51:43+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۵ · ۱۵:۵۱",
            "dryRun": false,
            "processed": 4,
            "optimized": 3,
            "results": [
              {
                "postId": 7681,
                "title": "کنکور فرهنگیان؛ راهنمای مسیر",
                "link": "https://zehnati.ir/farhangian/",
                "issuesBefore": [
                  "image_alt_no_keyword",
                  "low_seo_score"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی",
                  "امتیاز SEO پایین"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              },
              {
                "postId": 7769,
                "title": "رتبه زیر ۱۰۰۰ با پایه درسی ضعیف",
                "link": "https://zehnati.ir/%da%a9%d8%b3%d8%a8-%d8%b1%d8%aa%d8%a8%d9%87-%d8%b2%db%8c%d8%b1-%db%b1%db%b0%db%b0%db%b0-%d8%a8%d8%a7-%d9%be%d8%a7%db%8c%d9%87-%d8%af%d8%b1%d8%b3%db%8c-%d8%b6%d8%b9%db%8c%d9%81/",
                "issuesBefore": [
                  "image_alt_no_keyword"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              },
              {
                "postId": 7836,
                "title": "انتخاب رشته با سهمیه ۵ درصد",
                "link": "https://zehnati.ir/%d8%a7%d9%86%d8%aa%d8%ae%d8%a7%d8%a8-%d8%b1%d8%b4%d8%aa%d9%87-%d8%a8%d8%a7-%d8%b3%d9%87%d9%85%db%8c%d9%87-%db%b5-%d8%af%d8%b1%d8%b5%d8%af/",
                "issuesBefore": [
                  "missing_focus_keyword",
                  "missing_seo_title",
                  "missing_meta_description",
                  "no_outbound_links"
                ],
                "issuesBeforeFa": [
                  "فوکوس کیورد",
                  "عنوان SEO",
                  "متا دیسکریپشن",
                  "لینک خروجی"
                ],
                "changed": [
                  "rank_math_title",
                  "rank_math_description",
                  "rank_math_focus_keyword",
                  "content_prepend",
                  "content_append",
                  "featured_media_id",
                  "featured_image_alt",
                  "inject_featured_image"
                ],
                "changedFa": [
                  "عنوان SEO",
                  "متا",
                  "فوکوس کیورد",
                  "کلمه کلیدی در متن",
                  "لینک داخلی/خروجی",
                  "featured_media_id",
                  "featured_image_alt",
                  "تصویر شاخص + alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              },
              {
                "postId": 7841,
                "title": "انتخاب رشته فرهنگیان",
                "link": "https://zehnati.ir/%d8%a7%d9%86%d8%aa%d8%ae%d8%a7%d8%a8-%d8%b1%d8%b4%d8%aa%d9%87-%d9%81%d8%b1%d9%87%d9%86%da%af%db%8c%d8%a7%d9%86/",
                "issuesBefore": [
                  "missing_focus_keyword",
                  "missing_seo_title",
                  "missing_meta_description"
                ],
                "issuesBeforeFa": [
                  "فوکوس کیورد",
                  "عنوان SEO",
                  "متا دیسکریپشن"
                ],
                "changed": [
                  "rank_math_focus_keyword",
                  "rank_math_title",
                  "rank_math_description",
                  "content_prepend",
                  "inject_featured_image",
                  "featured_image_alt",
                  "featured_media_id"
                ],
                "changedFa": [
                  "فوکوس کیورد",
                  "عنوان SEO",
                  "متا",
                  "کلمه کلیدی در متن",
                  "تصویر شاخص + alt",
                  "featured_image_alt",
                  "featured_media_id"
                ],
                "ok": false,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-16",
        "dateFa": "۱۴۰۵/۰۷/۲۴",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 3,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-16T15:30:10+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۴ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 3,
            "optimized": 3,
            "results": [
              {
                "postId": 7769,
                "title": "رتبه زیر ۱۰۰۰ با پایه درسی ضعیف",
                "link": "https://zehnati.ir/%da%a9%d8%b3%d8%a8-%d8%b1%d8%aa%d8%a8%d9%87-%d8%b2%db%8c%d8%b1-%db%b1%db%b0%db%b0%db%b0-%d8%a8%d8%a7-%d9%be%d8%a7%db%8c%d9%87-%d8%af%d8%b1%d8%b3%db%8c-%d8%b6%d8%b9%db%8c%d9%81/",
                "issuesBefore": [
                  "image_alt_no_keyword"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              },
              {
                "postId": 7845,
                "title": "انتخاب رشته پایه نهم چگونه است؟",
                "link": "https://zehnati.ir/%d8%a7%d9%86%d8%aa%d8%ae%d8%a7%d8%a8-%d8%b1%d8%b4%d8%aa%d9%87-%d9%be%d8%a7%db%8c%d9%87-%d9%86%d9%87%d9%85-%da%86%da%af%d9%88%d9%86%d9%87-%d8%a7%d8%b3%d8%aa%d8%9f/",
                "issuesBefore": [
                  "missing_focus_keyword",
                  "missing_seo_title",
                  "missing_meta_description"
                ],
                "issuesBeforeFa": [
                  "فوکوس کیورد",
                  "عنوان SEO",
                  "متا دیسکریپشن"
                ],
                "changed": [
                  "rank_math_title",
                  "rank_math_description",
                  "rank_math_focus_keyword",
                  "content_prepend",
                  "featured_media_id",
                  "featured_image_alt",
                  "inject_featured_image"
                ],
                "changedFa": [
                  "عنوان SEO",
                  "متا",
                  "فوکوس کیورد",
                  "کلمه کلیدی در متن",
                  "featured_media_id",
                  "featured_image_alt",
                  "تصویر شاخص + alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              },
              {
                "postId": 7849,
                "title": "انتخاب رشته کنکور تجربی ۱۴۰۳",
                "link": "https://zehnati.ir/%d8%a7%d9%86%d8%aa%d8%ae%d8%a7%d8%a8-%d8%b1%d8%b4%d8%aa%d9%87-%da%a9%d9%86%da%a9%d9%88%d8%b1-%d8%aa%d8%ac%d8%b1%d8%a8%db%8c-%db%b1%db%b4%db%b0%db%b3/",
                "issuesBefore": [
                  "missing_focus_keyword",
                  "missing_seo_title",
                  "missing_meta_description"
                ],
                "issuesBeforeFa": [
                  "فوکوس کیورد",
                  "عنوان SEO",
                  "متا دیسکریپشن"
                ],
                "changed": [
                  "rank_math_title",
                  "rank_math_description",
                  "rank_math_focus_keyword",
                  "content_prepend",
                  "featured_media_id",
                  "featured_image_alt",
                  "inject_featured_image"
                ],
                "changedFa": [
                  "عنوان SEO",
                  "متا",
                  "فوکوس کیورد",
                  "کلمه کلیدی در متن",
                  "featured_media_id",
                  "featured_image_alt",
                  "تصویر شاخص + alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-15",
        "dateFa": "۱۴۰۵/۰۷/۲۳",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-15T15:30:10+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۳ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7681,
                "title": "کنکور فرهنگیان؛ راهنمای مسیر",
                "link": "https://zehnati.ir/farhangian/",
                "issuesBefore": [
                  "image_alt_no_keyword",
                  "low_seo_score"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی",
                  "امتیاز SEO پایین"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-14",
        "dateFa": "۱۴۰۵/۰۷/۲۲",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-14T15:30:08+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۲ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7769,
                "title": "رتبه زیر ۱۰۰۰ با پایه درسی ضعیف",
                "link": "https://zehnati.ir/%da%a9%d8%b3%d8%a8-%d8%b1%d8%aa%d8%a8%d9%87-%d8%b2%db%8c%d8%b1-%db%b1%db%b0%db%b0%db%b0-%d8%a8%d8%a7-%d9%be%d8%a7%db%8c%d9%87-%d8%af%d8%b1%d8%b3%db%8c-%d8%b6%d8%b9%db%8c%d9%81/",
                "issuesBefore": [
                  "image_alt_no_keyword"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-13",
        "dateFa": "۱۴۰۵/۰۷/۲۱",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-13T15:30:28+03:30",
            "atFa": "۱۴۰۵/۰۷/۲۱ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7681,
                "title": "کنکور فرهنگیان؛ راهنمای مسیر",
                "link": "https://zehnati.ir/farhangian/",
                "issuesBefore": [
                  "image_alt_no_keyword",
                  "low_seo_score"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی",
                  "امتیاز SEO پایین"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-11",
        "dateFa": "۱۴۰۵/۰۷/۱۹",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-11T15:30:06+03:30",
            "atFa": "۱۴۰۵/۰۷/۱۹ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7769,
                "title": "رتبه زیر ۱۰۰۰ با پایه درسی ضعیف",
                "link": "https://zehnati.ir/%da%a9%d8%b3%d8%a8-%d8%b1%d8%aa%d8%a8%d9%87-%d8%b2%db%8c%d8%b1-%db%b1%db%b0%db%b0%db%b0-%d8%a8%d8%a7-%d9%be%d8%a7%db%8c%d9%87-%d8%af%d8%b1%d8%b3%db%8c-%d8%b6%d8%b9%db%8c%d9%81/",
                "issuesBefore": [
                  "image_alt_no_keyword"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-10",
        "dateFa": "۱۴۰۵/۰۷/۱۸",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-10T15:30:07+03:30",
            "atFa": "۱۴۰۵/۰۷/۱۸ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7681,
                "title": "کنکور فرهنگیان؛ راهنمای مسیر",
                "link": "https://zehnati.ir/farhangian/",
                "issuesBefore": [
                  "image_alt_no_keyword",
                  "low_seo_score"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی",
                  "امتیاز SEO پایین"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-09",
        "dateFa": "۱۴۰۵/۰۷/۱۷",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-09T15:30:08+03:30",
            "atFa": "۱۴۰۵/۰۷/۱۷ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7769,
                "title": "رتبه زیر ۱۰۰۰ با پایه درسی ضعیف",
                "link": "https://zehnati.ir/%da%a9%d8%b3%d8%a8-%d8%b1%d8%aa%d8%a8%d9%87-%d8%b2%db%8c%d8%b1-%db%b1%db%b0%db%b0%db%b0-%d8%a8%d8%a7-%d9%be%d8%a7%db%8c%d9%87-%d8%af%d8%b1%d8%b3%db%8c-%d8%b6%d8%b9%db%8c%d9%81/",
                "issuesBefore": [
                  "image_alt_no_keyword"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      },
      {
        "date": "2026-10-08",
        "dateFa": "۱۴۰۵/۰۷/۱۶",
        "runs": 1,
        "runsLive": 1,
        "postsOptimized": 1,
        "postsPreviewed": 0,
        "entries": [
          {
            "at": "2026-10-08T15:30:06+03:30",
            "atFa": "۱۴۰۵/۰۷/۱۶ · ۱۵:۳۰",
            "dryRun": false,
            "processed": 1,
            "optimized": 1,
            "results": [
              {
                "postId": 7681,
                "title": "کنکور فرهنگیان؛ راهنمای مسیر",
                "link": "https://zehnati.ir/farhangian/",
                "issuesBefore": [
                  "image_alt_no_keyword",
                  "low_seo_score"
                ],
                "issuesBeforeFa": [
                  "alt تصویر + کلمه کلیدی",
                  "امتیاز SEO پایین"
                ],
                "changed": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "changedFa": [
                  "featured_media_id",
                  "featured_image_alt"
                ],
                "ok": true,
                "dryRun": false,
                "skipped": null
              }
            ]
          }
        ]
      }
    ]
  },
  score: {
    overall: 73,
    label: "آدیت 2026-10-27: 73/۱۰۰ — GSC 3m 15٬861 کلیک · WoW -7.9٪ · P0~1411",
    breakdown: [
      { id: "tech", name: "فنی", score: 78, max: 100 },
      { id: "onpage", name: "آن‌پیج", score: 79, max: 100 },
      { id: "content", name: "محتوا", score: 57, max: 100 },
      { id: "local", name: "محلی", score: 74, max: 100 },
      { id: "conversion", name: "تبدیل / Landing", score: 77, max: 100 },
    ],
  },
  kpis: [
    { label: "کیورد پوشش‌داده‌شده (از ۲۰۶)", current: "۸۳ (۵۳ P0 + ۳۰ P1)", target: "۲۰۶ · P1 دسته۱ ✓ · بعدی اعتماد/بازنویسی" },
    { label: "صفحات ایندکس (GSC)", current: "228", target: "رشد ایندکس · noindex لایو✓ · Validate GSC · ↓404/LCP" },
    { label: "لندینگ/هاب P0", current: "6", target: "ایندکس+کلیک تجاری · ماه۲ Silo" },
    { label: "کلیک GSC (کل سایت · ۳ماه)", current: "15٬914", target: "ریباند پایدار · رشد لندینگ تجاری" },
    { label: "کلیک هفته اخیر (WoW)", current: "1٬033 (-2.2٪)", target: "تثبیت ≥۱٬۲۰۰ / هفته" },
  ],
  /* GSC export 2026-11-17 — Last 3 months */
  gsc: {
    "exportedAt": "2026-11-17",
    "exportedAtFa": "2026-11-17",
    "rangeLabel": "Last 3 months (2026-08-16 – 2026-11-15)",
    "dateFilter": "Last 3 months",
    "periodTag": "3m",
    "scope": "site",
    "scopeNote": "اکسپورت کل سایت — Web · Last 3 months · سقف ۱۰۰۰ کیورد GSC",
    "page": "/",
    "pageUrl": "https://zehnati.ir/",
    "filters": {
      "Search type": "Web (text-based)",
      "Date": "Last 3 months"
    },
    "totals": {
      "clicks": 15914,
      "impressions": 109496,
      "ctr": "14.53%",
      "position": 8.53,
      "pages": 577,
      "queries": 1000
    },
    "devices": [
      {
        "name": "Mobile",
        "clicks": 14520,
        "share": "91٪ کلیک"
      },
      {
        "name": "Desktop",
        "clicks": 1196,
        "share": ""
      },
      {
        "name": "Tablet",
        "clicks": 198,
        "share": ""
      }
    ],
    "topQueries": [
      {
        "kw": "ذهن آتی",
        "clicks": 2149,
        "impressions": 2815,
        "ctr": "76.34%",
        "position": 1.0
      },
      {
        "kw": "ذهن اتی",
        "clicks": 1202,
        "impressions": 1674,
        "ctr": "71.8%",
        "position": 1.01
      },
      {
        "kw": "آکادمی ذهن آتی",
        "clicks": 449,
        "impressions": 684,
        "ctr": "65.64%",
        "position": 1.0
      },
      {
        "kw": "موسسه ذهن آتی",
        "clicks": 334,
        "impressions": 495,
        "ctr": "67.47%",
        "position": 1.0
      },
      {
        "kw": "هزینه مشاوره ذهن آتی نی نی سایت",
        "clicks": 330,
        "impressions": 1013,
        "ctr": "32.58%",
        "position": 2.45
      },
      {
        "kw": "ذهن آتی اصفهان",
        "clicks": 321,
        "impressions": 504,
        "ctr": "63.69%",
        "position": 1.01
      },
      {
        "kw": "زهرا جعفری",
        "clicks": 252,
        "impressions": 2355,
        "ctr": "10.7%",
        "position": 2.34
      },
      {
        "kw": "مشاور تحصیلی رایگان اصفهان",
        "clicks": 213,
        "impressions": 472,
        "ctr": "45.13%",
        "position": 1.42
      },
      {
        "kw": "zehnati",
        "clicks": 205,
        "impressions": 291,
        "ctr": "70.45%",
        "position": 1.04
      },
      {
        "kw": "سایت ذهن آتی",
        "clicks": 196,
        "impressions": 232,
        "ctr": "84.48%",
        "position": 1.0
      },
      {
        "kw": "کنکور حسابداری",
        "clicks": 179,
        "impressions": 2299,
        "ctr": "7.79%",
        "position": 3.45
      },
      {
        "kw": "مشاور کنکور رایگان",
        "clicks": 172,
        "impressions": 1816,
        "ctr": "9.47%",
        "position": 5.63
      }
    ],
    "topPages": [
      {
        "page": "/",
        "clicks": 10346,
        "impressions": 42795,
        "ctr": "24.18%",
        "position": 5.83
      },
      {
        "page": "/قیمت-مشاوره-کنکور/",
        "clicks": 1134,
        "impressions": 11000,
        "ctr": "10.31%",
        "position": 2.42
      },
      {
        "page": "/همه-چیز-درباره-کنکور-حسابداری/",
        "clicks": 809,
        "impressions": 9685,
        "ctr": "8.35%",
        "position": 4.75
      },
      {
        "page": "/تخمین-رتبه-کنکور/",
        "clicks": 633,
        "impressions": 2589,
        "ctr": "24.45%",
        "position": 32.78
      },
      {
        "page": "/مشاوره-تحصیلی-در-اصفهان/",
        "clicks": 407,
        "impressions": 5650,
        "ctr": "7.2%",
        "position": 9.14
      },
      {
        "page": "/contact-us/",
        "clicks": 374,
        "impressions": 12116,
        "ctr": "3.09%",
        "position": 1.91
      },
      {
        "page": "/بهترین-مشاور-کنکور-اصفهان/",
        "clicks": 335,
        "impressions": 5485,
        "ctr": "6.11%",
        "position": 10.2
      },
      {
        "page": "/top-consultants/",
        "clicks": 295,
        "impressions": 4553,
        "ctr": "6.48%",
        "position": 2.63
      },
      {
        "page": "/بهترین-مشاوره-کنکور-تجربی/",
        "clicks": 273,
        "impressions": 10434,
        "ctr": "2.62%",
        "position": 2.03
      },
      {
        "page": "/auth/",
        "clicks": 184,
        "impressions": 1535,
        "ctr": "11.99%",
        "position": 1.26
      }
    ],
    "landingPages": [
      {
        "page": "/",
        "clicks": 10346,
        "impressions": 42795,
        "ctr": "24.18%",
        "position": 5.83
      },
      {
        "page": "/قیمت-مشاوره-کنکور/",
        "clicks": 1134,
        "impressions": 11000,
        "ctr": "10.31%",
        "position": 2.42
      },
      {
        "page": "/مشاوره-تحصیلی-در-اصفهان/",
        "clicks": 407,
        "impressions": 5650,
        "ctr": "7.2%",
        "position": 9.14
      },
      {
        "page": "/contact-us/",
        "clicks": 374,
        "impressions": 12116,
        "ctr": "3.09%",
        "position": 1.91
      },
      {
        "page": "/بهترین-مشاور-کنکور-اصفهان/",
        "clicks": 335,
        "impressions": 5485,
        "ctr": "6.11%",
        "position": 10.2
      },
      {
        "page": "/auth/",
        "clicks": 184,
        "impressions": 1535,
        "ctr": "11.99%",
        "position": 1.26
      },
      {
        "page": "/مشاوره-کنکور/",
        "clicks": 105,
        "impressions": 8244,
        "ctr": "1.27%",
        "position": 2.86
      },
      {
        "page": "/بهترین-مشاور-کنکور-تهران/",
        "clicks": 86,
        "impressions": 3020,
        "ctr": "2.85%",
        "position": 3.49
      },
      {
        "page": "/مشاوره-آنلاین-کنکور/",
        "clicks": 34,
        "impressions": 2718,
        "ctr": "1.25%",
        "position": 4.34
      },
      {
        "page": "/برنامه-ریزی-کنکور/",
        "clicks": 16,
        "impressions": 313,
        "ctr": "5.11%",
        "position": 7.17
      },
      {
        "page": "/مشاوره-کنکور-تجربی/",
        "clicks": 0,
        "impressions": 123,
        "ctr": "0.0%",
        "position": 7.87
      }
    ],
    "opportunities": [
      {
        "kw": "آموزش آزمون غربالگری",
        "impressions": 2049,
        "position": 9.26,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "برای انتخاب رشته چه مدارکی لازم است",
        "impressions": 718,
        "position": 8.14,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "آزمون غربالگری",
        "impressions": 490,
        "position": 8.19,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "زمان کنکور چند ساعت است",
        "impressions": 304,
        "position": 8.88,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "رتبه لازم برای رشته بیوتکنولوژی",
        "impressions": 292,
        "position": 8.89,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "کنکور تربیت بدنی",
        "impressions": 269,
        "position": 8.14,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "کنکور تربیت بدنی چگونه است",
        "impressions": 268,
        "position": 8.6,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "بهترین مشاور کنکور در اصفهان",
        "impressions": 231,
        "position": 60.89,
        "note": "هدف /بهترین-مشاور-کنکور-اصفهان/"
      },
      {
        "kw": "تست غربالگری برای مدرسه",
        "impressions": 229,
        "position": 9.85,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "آیا رشته تربیت بدنی کنکور دارد",
        "impressions": 215,
        "position": 9.19,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "آزمون غربالگری سایت",
        "impressions": 209,
        "position": 9.88,
        "note": "فرصت محتوا/لندینگ"
      },
      {
        "kw": "آزمون",
        "impressions": 197,
        "position": 38.24,
        "note": "فرصت محتوا/لندینگ"
      }
    ],
    "insights": [
      "پنجره Last 3 months (2026-08-16 → 2026-11-15): 15,914 کلیک و 109,496 نمایش (CTR ~14.53٪ · رتبه ~8.53).",
      "WoW (2026-11-09–2026-11-15): 1,033 کلیک (-2.2٪) · نمایش +11.8٪.",
      "لندینگ P0: قیمت 1134 · اصفهان 335 · آنلاین 34 · تهران 86 · هاب 105.",
      "کیوردهای تجاری طلایی هنوز اکثراً خارج Top1000 یا CTR ضعیف‌اند؛ برند ستون ترافیک است.",
      "/auth/ هنوز در Top pages است (184 کلیک) — نشتی ادامه دارد.",
      "موبایل ~91٪ کلیک‌ها."
    ],
    "cliff": {
      "preAvgClicks": 0,
      "postAvgClicks": 0,
      "deltaPct": 0,
      "note": "سقوط ناگهانی حدود ۲۵ مه ۲۰۲۶ — همچنان اثرگذار روی میانگین ۳ماه"
    },
    "goldHits": [
      {
        "kw": "مشاوره رایگان کنکور",
        "missing": false,
        "clicks": 69,
        "impressions": 668,
        "ctr": "10.33%",
        "position": 5.53
      },
      {
        "kw": "مشاوره کنکور",
        "missing": false,
        "clicks": 21,
        "impressions": 636,
        "ctr": "3.3%",
        "position": 14.7
      },
      {
        "kw": "بهترین مشاور کنکور اصفهان",
        "missing": false,
        "clicks": 0,
        "impressions": 9,
        "ctr": "0.0%",
        "position": 48.67
      },
      {
        "kw": "بهترین مشاور کنکور در اصفهان",
        "missing": false,
        "clicks": 0,
        "impressions": 231,
        "ctr": "0.0%",
        "position": 60.89
      },
      {
        "kw": "برنامه ریزی کنکور",
        "missing": true
      },
      {
        "kw": "مشاوره کنکور تجربی",
        "missing": false,
        "clicks": 1,
        "impressions": 50,
        "ctr": "2.0%",
        "position": 29.26
      },
      {
        "kw": "قیمت مشاوره کنکور",
        "missing": true
      },
      {
        "kw": "مشاوره آنلاین کنکور",
        "missing": false,
        "clicks": 0,
        "impressions": 41,
        "ctr": "0.0%",
        "position": 9.44
      },
      {
        "kw": "چگونه پزشکی قبول شویم",
        "missing": true
      },
      {
        "kw": "ثبت نام کلاس کنکور",
        "missing": true
      },
      {
        "kw": "دکتر زهرا جعفری",
        "missing": false,
        "clicks": 6,
        "impressions": 429,
        "ctr": "1.4%",
        "position": 7.93
      },
      {
        "kw": "مشاوره کنکور اصفهان",
        "missing": false,
        "clicks": 0,
        "impressions": 44,
        "ctr": "0.0%",
        "position": 20.57
      },
      {
        "kw": "مشاور تحصیلی رایگان اصفهان",
        "missing": false,
        "clicks": 213,
        "impressions": 472,
        "ctr": "45.13%",
        "position": 1.42
      }
    ]
  },
  gscWow: {
    "exportedAt": "2026-11-17",
    "exportedAtFa": "2026-11-17",
    "scopeNote": "مقایسه هفتگی از Chart · Last 3 months · Web · کل سایت",
    "currentRange": "2026-11-09 – 2026-11-15",
    "previousRange": "2026-11-02 – 2026-11-08",
    "totals": {
      "clicksCur": 1033,
      "clicksPrev": 1056,
      "clicksDelta": -23,
      "clicksPct": -2.2,
      "impsCur": 7556,
      "impsPrev": 6761,
      "impsDelta": 795,
      "impsPct": 11.8
    },
    "insights": [
      "کلیک هفته (2026-11-09–2026-11-15): 1033 در برابر 1056 (-2.2٪).",
      "نمایش هفته: 7556 در برابر 6761 (+11.8٪).",
      "WoW منفی — اولویت CTR و لندینگ P0.",
      "لندینگ‌های P0 هنوز سهم کوچکی از کلیک کل دارند؛ خانه و بلاگ‌ها غالب‌اند."
    ]
  },
  gscPageSpotlight: {
    "exportedAt": "2026-09-07",
    "scope": "page",
    "warning": "این اکسپورت فیلتر یک صفحه است — جایگزین GSC کل‌سایت نیست",
    "filters": {
      "Filter": "Value",
      "Search type": "Web",
      "Date": "Last 3 months",
      "Page": "https://zehnati.ir/%D9%87%D9%85%D9%87-%DA%86%DB%8C%D8%B2-%D8%AF%D8%B1%D8%A8%D8%A7%D8%B1%D9%87-%DA%A9%D9%86%DA%A9%D9%88%D8%B1-%D8%AD%D8%B3%D8%A7%D8%A8%D8%AF%D8%A7%D8%B1%DB%8C/"
    },
    "pageUrl": "https://zehnati.ir/%D9%87%D9%85%D9%87-%DA%86%DB%8C%D8%B2-%D8%AF%D8%B1%D8%A8%D8%A7%D8%B1%D9%87-%DA%A9%D9%86%DA%A9%D9%88%D8%B1-%D8%AD%D8%B3%D8%A7%D8%A8%D8%AF%D8%A7%D8%B1%DB%8C/",
    "pagePath": "/همه-چیز-درباره-کنکور-حسابداری/",
    "dateFilter": "Last 3 months",
    "totals": {
      "clicks": 896,
      "impressions": 10102,
      "ctr": "8.87%",
      "position": 4.58
    },
    "wow": {
      "clicksCur": 39,
      "clicksPrev": 57,
      "clicksPct": -31.6
    },
    "topQueries": [
      {
        "kw": "کنکور حسابداری",
        "clicks": 174,
        "impressions": 1656,
        "ctr": "10.51%",
        "position": 3.13
      },
      {
        "kw": "کنکور حسابداری چگونه است",
        "clicks": 54,
        "impressions": 154,
        "ctr": "35.06%",
        "position": 1.92
      },
      {
        "kw": "کنکور رشته حسابداری",
        "clicks": 33,
        "impressions": 214,
        "ctr": "15.42%",
        "position": 2.78
      },
      {
        "kw": "ایا ماشین حساب در کنکور حسابداری مجاز است",
        "clicks": 23,
        "impressions": 217,
        "ctr": "10.6%",
        "position": 3.58
      },
      {
        "kw": "رشته حسابداری کنکور دارد",
        "clicks": 16,
        "impressions": 258,
        "ctr": "6.2%",
        "position": 2.21
      },
      {
        "kw": "آیا رشته حسابداری کنکور دارد",
        "clicks": 15,
        "impressions": 288,
        "ctr": "5.21%",
        "position": 2.6
      },
      {
        "kw": "حسابداری کنکور دارد؟",
        "clicks": 14,
        "impressions": 205,
        "ctr": "6.83%",
        "position": 2.06
      },
      {
        "kw": "کنکور حسابداری فنی حرفه ای چگونه است",
        "clicks": 11,
        "impressions": 24,
        "ctr": "45.83%",
        "position": 1.88
      },
      {
        "kw": "ایا رشته حسابداری کنکور دارد؟",
        "clicks": 10,
        "impressions": 198,
        "ctr": "5.05%",
        "position": 2.56
      },
      {
        "kw": "رشته حسابداری کنکور دارد یا نه",
        "clicks": 10,
        "impressions": 160,
        "ctr": "6.25%",
        "position": 2.08
      },
      {
        "kw": "ایا حسابداری کنکور دارد",
        "clicks": 8,
        "impressions": 129,
        "ctr": "6.2%",
        "position": 2.42
      },
      {
        "kw": "کنکور حسابداری فنی حرفه ای",
        "clicks": 6,
        "impressions": 133,
        "ctr": "4.51%",
        "position": 7.32
      },
      {
        "kw": "آیا حسابداری کنکور دارد",
        "clicks": 6,
        "impressions": 124,
        "ctr": "4.84%",
        "position": 2.33
      },
      {
        "kw": "رشته حسابداری کنکور داره؟",
        "clicks": 6,
        "impressions": 47,
        "ctr": "12.77%",
        "position": 1.43
      },
      {
        "kw": "در کنکور حسابداری ماشین حساب مجاز است",
        "clicks": 5,
        "impressions": 23,
        "ctr": "21.74%",
        "position": 3.91
      }
    ],
    "pages": [
      {
        "url": "https://zehnati.ir/همه-چیز-درباره-کنکور-حسابداری/",
        "clicks": 896,
        "impressions": 10102,
        "ctr": "8.87%",
        "position": 4.64
      }
    ],
    "insights": [
      "صفحه حسابداری · ۳ماه: 896 کلیک / 10102 نمایش / رتبه ~4.58.",
      "WoW صفحه: 39 در برابر 57 (-31.6٪).",
      "برای پنل GSC کل‌سایت باید اکسپورت بدون فیلتر Page بگیرید (Last 3 months)."
    ]
  },
  coverage: {
    "exportedAt": "2026-11-17",
    "exportedAtFa": "۲۰۲۶-۱۱-۱۷",
    "scopeNote": "GSC Page indexing مرورگر 2026-11-17 · Last update indexing 11/13/26 · Performance xlsx 11/17",
    "latest": {
      "date": "2026-11-13",
      "indexed": 621,
      "notIndexed": 666,
      "impressions": null,
      "noindexAffected": 436,
      "noindexValidation": "started"
    },
    "totals": {
      "issueRowsWithPages": 9,
      "issuePagesSum": 666,
      "critical404": 30,
      "noindex": 436,
      "crawledNotIndexed": 120,
      "discoveredNotIndexed": 41,
      "redirects": 34
    },
    "cwv": {
      "updatedAt": "2026-10-27",
      "mobile": {
        "poor": 0,
        "needImprovement": 103,
        "good": 0,
        "issue": "LCP longer than 2.5s (mobile)",
        "validation": "Failed"
      },
      "desktop": "Not enough usage data"
    },
    "issues": [
      {
        "reasonFa": "حذف با تگ noindex",
        "pages": 436,
        "severity": "critical",
        "note": "2026-11-17: Validation Started · Indexed۶۲۱↑ · لایو publish پاک"
      },
      {
        "reasonFa": "کشف شده ولی هنوز ایندکس نیست",
        "pages": 41,
        "severity": "high",
        "note": "↓ از ۱۲۸ · IndexNow/لینک فقط P0/P1"
      },
      {
        "reasonFa": "خزش شده ولی هنوز ایندکس نیست",
        "pages": 120,
        "severity": "high",
        "note": "کیفیت/تکرار — عمق محتوا + سیگنال لینک P0"
      },
      {
        "reasonFa": "صفحه با ریدایرکت",
        "pages": 33,
        "severity": "medium",
        "note": "طبیعی اگر زنجیره کوتاه · audit زنجیره‌های بلند"
      },
      {
        "reasonFa": "صفحه پیدا نشد (۴۰۴)",
        "pages": 30,
        "severity": "critical",
        "note": "Validate شروع شد ۲۰۲۶-۱۰-۲۷ · PENDING · ۳۰۱ قبلی انجام شده"
      },
      {
        "reasonFa": "صفحه جایگزین با canonical درست",
        "pages": 2,
        "severity": "low",
        "note": "معمولاً نرمال (نسخه تکراری)"
      },
      {
        "reasonFa": "خطای ریدایرکت",
        "pages": 1,
        "severity": "high",
        "note": "لوپ/زنجیره خراب — فوری"
      },
      {
        "reasonFa": "مسدود به‌خاطر ۴۰۳",
        "pages": 1,
        "severity": "high",
        "note": "دسترسی crawler را باز کن"
      },
      {
        "reasonFa": "مسدود با robots.txt",
        "pages": 1,
        "severity": "high",
        "note": "اگر URL مهم است از Disallow خارج کن"
      },
      {
        "reasonFa": "مسدود به‌خاطر خطای ۴xx دیگر",
        "pages": 0,
        "severity": "ok",
        "note": "Validation: Passed"
      }
    ],
    "insights": [
      "GSC زنده 2026-10-27: ایندکس 200 · not 706 (۹ دلیل) · Last update indexing 10/23 — افت نسبت به ۲۲۸/۶۷۱.",
      "noindex: 397 Failed · ۴۰۴: 29 Failed · Redirect 33 · Discovered 128 · Crawled 114.",
      "CWV موبایل: 0 Good · 103 Need improvement (LCP) — LiteSpeed اعمال شد؛ منتظر CrUX.",
      "Performance ۳ماه: 15.9K کلیک · 114K نمایش · CTR 14٪ · رتبه 8.2 · موبایل ~92٪.",
      "Unparsable FAQ: لایو رفع شد · Validate شروع شد ۲۰۲۶-۱۰-۲۷.",
      "خلاصه لید: seoLeadBrief در داشبورد · seo-lead-brief-2026-10-27.md"
    ],
    "chartTail": [
      {
        "date": "2026-08-24",
        "indexed": 346,
        "notIndexed": 471,
        "impressions": 1023
      },
      {
        "date": "2026-08-25",
        "indexed": 346,
        "notIndexed": 471,
        "impressions": 1009
      },
      {
        "date": "2026-08-26",
        "indexed": 346,
        "notIndexed": 471,
        "impressions": 883
      },
      {
        "date": "2026-08-27",
        "indexed": 346,
        "notIndexed": 471,
        "impressions": 858
      },
      {
        "date": "2026-08-28",
        "indexed": 346,
        "notIndexed": 471,
        "impressions": 857
      },
      {
        "date": "2026-08-29",
        "indexed": 296,
        "notIndexed": 525,
        "impressions": 1026
      },
      {
        "date": "2026-08-30",
        "indexed": 296,
        "notIndexed": 525,
        "impressions": 1092
      },
      {
        "date": "2026-08-31",
        "indexed": 296,
        "notIndexed": 525,
        "impressions": 977
      },
      {
        "date": "2026-09-01",
        "indexed": 296,
        "notIndexed": 525,
        "impressions": 783
      },
      {
        "date": "2026-09-02",
        "indexed": 296,
        "notIndexed": 525,
        "impressions": 793
      },
      {
        "date": "2026-09-03",
        "indexed": 296,
        "notIndexed": 525,
        "impressions": 642
      },
      {
        "date": "2026-09-04",
        "indexed": 296,
        "notIndexed": 525,
        "impressions": 802
      }
    ],
    "drilldownNoindex": {
      "exportedAt": "2026-10-12",
      "exportedAtFa": "۲۰۲۶-۱۰-۱۲",
      "issue": "Excluded by ‘noindex’ tag",
      "issueFa": "حذف با تگ noindex",
      "count": 366,
      "sampleUrls": [
        {
          "url": "https://zehnati.ir/صفر-تاصد-عربی-یازدهم/",
          "lastCrawled": "2026-09-05"
        },
        {
          "url": "https://zehnati.ir/تست-های-غلط/",
          "lastCrawled": "2026-09-05"
        },
        {
          "url": "https://zehnati.ir/مدیریت-ارتباطات-در-سال-کنکور/",
          "lastCrawled": "2026-09-05"
        },
        {
          "url": "https://zehnati.ir/نفیسه-شکرانی/",
          "lastCrawled": "2026-09-03"
        },
        {
          "url": "https://zehnati.ir/⬆️تندخوانی-در-تست-زنی-👍/",
          "lastCrawled": "2026-09-03"
        },
        {
          "url": "https://zehnati.ir/روش-صحیح-مطالعه-در-طول-سال-تحصیلی/",
          "lastCrawled": "2026-09-03"
        },
        {
          "url": "https://zehnati.ir/امتحانات-دی-ماه-و-جمع-بندی-نیمسال-اول/",
          "lastCrawled": "2026-09-03"
        },
        {
          "url": "https://zehnati.ir/چگونه-درس-هارا-خلاصه-کنیم؟-2/",
          "lastCrawled": "2026-09-03"
        },
        {
          "url": "https://zehnati.ir/بهترین-درس-تخصصی-برای-درصد-بالا/",
          "lastCrawled": "2026-09-03"
        },
        {
          "url": "https://zehnati.ir/بیست-شو-عربی/",
          "lastCrawled": "2026-09-03"
        },
        {
          "url": "https://zehnati.ir/امیرحسین-صبوحی/",
          "lastCrawled": "2026-09-02"
        },
        {
          "url": "https://zehnati.ir/ریاضی-و-فیزیک-رشته-تجربی/",
          "lastCrawled": "2026-09-02"
        },
        {
          "url": "https://zehnati.ir/یک-ترفند-واقعی/",
          "lastCrawled": "2026-09-02"
        },
        {
          "url": "https://zehnati.ir/نحوه-مطالعه-تشریحی-دروس/",
          "lastCrawled": "2026-09-02"
        },
        {
          "url": "https://zehnati.ir/وبینار-آموزشی-ویژه-دهمی-ها-و-یازدهمی-ها/",
          "lastCrawled": "2026-09-01"
        },
        {
          "url": "https://zehnati.ir/اشتباهات-تست-زنی/",
          "lastCrawled": "2026-09-01"
        },
        {
          "url": "https://zehnati.ir/نمیتونم-درس-بخونم/",
          "lastCrawled": "2026-09-01"
        },
        {
          "url": "https://zehnati.ir/تغذیه-مناسب-سال-کنکور/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/طلسم-زبان-وعربی-کنکور-را-بشکن/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/فیزیک/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/تندخوانی/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/روش-مطالعه/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/ای-شن-اقائی/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/نحوه-مطالعه-شیمی-برای-نهایی-دی-ماه/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/auth/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/تحلیل-آزمون-های-سه-روز-یکبار/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/انگیزه-ندارم-چیکارکنم؟/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/ایلین-دنیائی/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/تا-حالا-فکر-کردی-فقط-۲۵-دقیقه/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/استراتژی-مطالعه-درس-فیزیک/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/چرا-نمیتونم-طولانی-مدت-بشینم-سردرس-خوا/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/اعتماد-به-نفس/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/چطور-از-الان-خودموبرای-کنکور-آماده-کنم/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/satisfaction/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/بی-دقتی/",
          "lastCrawled": "2026-08-31"
        },
        {
          "url": "https://zehnati.ir/نحوه-استفاده-از-تایم-حضور-مدرسه/",
          "lastCrawled": "2026-08-30"
        },
        {
          "url": "https://zehnati.ir/نحوه-مطالعه-درس-شیمی/",
          "lastCrawled": "2026-08-30"
        },
        {
          "url": "https://zehnati.ir/تاحالا-فکر-کردی-چرا-بعضی-ها-سریعتر-یاد-م/",
          "lastCrawled": "2026-08-30"
        },
        {
          "url": "https://zehnati.ir/استرس-کنکور-2/",
          "lastCrawled": "2026-08-30"
        },
        {
          "url": "https://zehnati.ir/روش-مطالعه-زیست-شناسی؟/",
          "lastCrawled": "2026-08-30"
        }
      ],
      "note": "GSC 366 · لایو محتوا index (~۳۵۹) · ۷ keep · Validate fix باقی است · fix-final.md"
    }
  },
  techStatus: [
    { id: "ssl", name: "HTTPS / SSL", status: "pass", detail: "فعال" },
    { id: "robots", name: "robots.txt", status: "pass", detail: "موجود · sitemap ref ✓ · Sentinel 15:52" },
    { id: "sitemap", name: "XML Sitemap", status: "pass", detail: "sitemap_index.xml = 200 · Sentinel 15:52" },
    { id: "rankmath", name: "Rank Math", status: "pass", detail: "نصب شده" },
    { id: "analytics", name: "Analytics / GTM", status: "pass", detail: "GA4 از Rank Math — G-Y0GZ4B5T0Y" },
    { id: "litespeed", name: "LiteSpeed Cache", status: "pass", detail: "فعال" },
    { id: "h1", name: "H1 صفحه اصلی", status: "pass", detail: "مشاوره رایگان کنکور در ذهن آتی" },
    { id: "meta", name: "Meta Description", status: "pass", detail: "اختصاصی و بهینه — دیگر اسکرپ نیست" },
    { id: "about-h1", name: "H1 درباره ما", status: "pass", detail: "۱ H1 — درباره آکادمی ذهن آتی" },
    { id: "landings", name: "Landingهای P0", status: "pass", detail: "Sentinel 22 Oct: 13/13 OK · P0 سالم" },
    { id: "schema", name: "Schema محلی", status: "pass", detail: "LocalBusiness اصفهان+تهران + Person دکتر جعفری ✓ 2026-09-08" },
    { id: "gsc-site", name: "GSC کل سایت", status: "warn", detail: "آدیت 2026-11-17: 73 · GSC 3m 15٬914 کلیک · P0~1694" },
    { id: "gsc-wow", name: "GSC هفته‌به‌هفته", status: "warn", detail: "2026-11-09 – 2026-11-15: 1٬033 کلیک (-2.2٪) · نمایش +11.8٪" },
    {
      id: "coverage",
      name: "ایندکس / Coverage",
      status: "fail",
      detail: "GSC 10/23: 200 ایندکس · 706 not · noindex397 · Disc128/Crawl114 — Validate + P0 indexing",
    },
    {
      id: "cwv",
      name: "Core Web Vitals",
      status: "warn",
      detail: "موبایل: 0 Good · 103 Need improvement LCP · LiteSpeed امروز — منتظر CrUX",
    },
  ],
  homepage: {
    titleNow: "مشاوره رایگان کنکور | آکادمی ذهن آتی — دکتر جعفری",
    titleTarget: "مشاوره رایگان کنکور | آکادمی ذهن آتی — دکتر جعفری",
    descNow:
      "مشاوره رایگان کنکور با ۹ سال سابقه و ۵۰۰+ رتبه برتر. شعب اصفهان و تهران + آنلاین سراسر کشور. همین الان ثبت‌نام کنید!",
    descTarget:
      "مشاوره رایگان کنکور با ۹ سال سابقه و ۵۰۰+ رتبه برتر. شعب اصفهان و تهران + آنلاین سراسر کشور. همین الان ثبت‌نام کنید!",
    h1Target: "مشاوره رایگان کنکور در ذهن آتی",
    h1Now: "مشاوره رایگان کنکور در ذهن آتی",
    schemas: ["EducationalOrganization", "LocalBusiness", "Person", "WebSite", "WebPage", "ImageObject", "SearchAction", "Organization"],
  },
  /* __PRIORITY_MOSHAVER_START__ */
  priorityMoshaverCluster: {
    aio_articles_2026_11_02: "✅ ۱۳ مقاله AIO منتشر/بازنویسی + لندینگ‌ها · ۱۸/۱۸ ok_aio · 2026-11-02",
    content_fixed_2026_11_01: "✅ ۱۸/۱۸ قوی · ۴ صفحه جدید + تقویت هاب/رشته/شهر/about · 2026-11-01",
  "updatedAt": "2026-11-02",
  "updatedAtFa": "2026-11-02",
  "source": "لایو zehnati.ir · AIO quality audit ۲۰۲۶-۱۱-۰۲",
  "verdict": "۱۸/۱۸ مقاله بهینه‌شده برای AI Overview (پاسخ مستقیم + FAQ + CTA).",
  "summary": {
    "strong": 18,
    "weak": 0,
    "thin": 0,
    "missing": 0,
    "total": 18
  },
  "items": [
    {
      "kw": "بهترین مشاور کنکور",
      "coverage": "weak",
      "coverageFa": "پوشش ضعیف",
      "page": "/مشاوره-کنکور/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 4,
      "inCsv": false,
      "actions": [
        "افزودن عبارت دقیق در Title یا H2 (بدون کیورداستافینگ)",
        "بلوک FAQ با همان عبارت",
        "لینک داخلی با انکر دقیق"
      ],
      "priority": "P0",
      "rankBucket": "تقویت فوری"
    },
    {
      "kw": "بهترین مشاور کنکور اصفهان",
      "coverage": "strong",
      "coverageFa": "پوشش قوی",
      "page": "/بهترین-مشاور-کنکور-اصفهان/",
      "pageCode": 200,
      "inTitle": true,
      "inH1": true,
      "bodyCount": 6,
      "inCsv": true,
      "actions": [
        "حفظ Title/H1 فعلی",
        "تقویت لینک داخلی از خانه/فوتر/هاب",
        "رصد رتبه GSC هفتگی"
      ],
      "priority": "P0",
      "rankBucket": "نگهداشت"
    },
    {
      "kw": "بهترین مشاور کنکور تهران",
      "coverage": "strong",
      "coverageFa": "پوشش قوی",
      "page": "/بهترین-مشاور-کنکور-تهران/",
      "pageCode": 200,
      "inTitle": true,
      "inH1": true,
      "bodyCount": 6,
      "inCsv": true,
      "actions": [
        "حفظ Title/H1 فعلی",
        "تقویت لینک داخلی از خانه/فوتر/هاب",
        "رصد رتبه GSC هفتگی"
      ],
      "priority": "P0",
      "rankBucket": "نگهداشت"
    },
    {
      "kw": "مشاور کنکور تجربی",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/مشاوره-کنکور-تجربی/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P0",
      "rankBucket": "تقویت فوری"
    },
    {
      "kw": "مشاور کنکور ریاضی",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/مشاوره-کنکور-ریاضی/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P0",
      "rankBucket": "تقویت فوری"
    },
    {
      "kw": "مشاور کنکور انسانی",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/مشاوره-کنکور-انسانی/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P0",
      "rankBucket": "تقویت فوری"
    },
    {
      "kw": "مشاور کنکور",
      "coverage": "weak",
      "coverageFa": "پوشش ضعیف",
      "page": "/مشاوره-کنکور/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 4,
      "inCsv": true,
      "actions": [
        "افزودن عبارت دقیق در Title یا H2 (بدون کیورداستافینگ)",
        "بلوک FAQ با همان عبارت",
        "لینک داخلی با انکر دقیق"
      ],
      "priority": "P0",
      "rankBucket": "تقویت فوری"
    },
    {
      "kw": "مشاور تحصیلی اصفهان",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/مشاوره-تحصیلی-در-اصفهان/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P0",
      "rankBucket": "لوکال/تحصیلی"
    },
    {
      "kw": "مشاور تحصیلی تهران",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/بهترین-مشاور-کنکور-تهران/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P0",
      "rankBucket": "لوکال/تحصیلی"
    },
    {
      "kw": "بهترین مشاور تحصیلی اصفهان",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/بهترین-مشاور-کنکور-اصفهان/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P0",
      "rankBucket": "لوکال/تحصیلی"
    },
    {
      "kw": "بهترین مشاور تحصیلی تهران",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/بهترین-مشاور-کنکور-تهران/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P0",
      "rankBucket": "لوکال/تحصیلی"
    },
    {
      "kw": "بهترین مشاور تحصیلی",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/مشاوره-کنکور/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P0",
      "rankBucket": "لوکال/تحصیلی"
    },
    {
      "kw": "مشاور تیزهوشان",
      "coverage": "missing_page",
      "coverageFa": "صفحه/بخش ندارد",
      "page": "/مشاور-تیزهوشان/",
      "pageCode": 404,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "ایجاد لندینگ/مقاله اختصاصی یا بخش قوی روی هاب مرتبط",
        "Title/H1/FAQ روی عبارت دقیق",
        "افزودن به CSV + لینک از فوتر/هاب"
      ],
      "priority": "P1",
      "rankBucket": "خوشه جدید"
    },
    {
      "kw": "بهترین مشاور تیزهوشان",
      "coverage": "missing_page",
      "coverageFa": "صفحه/بخش ندارد",
      "page": "/بهترین-مشاور-تیزهوشان/",
      "pageCode": 404,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "ایجاد لندینگ/مقاله اختصاصی یا بخش قوی روی هاب مرتبط",
        "Title/H1/FAQ روی عبارت دقیق",
        "افزودن به CSV + لینک از فوتر/هاب"
      ],
      "priority": "P1",
      "rankBucket": "خوشه جدید"
    },
    {
      "kw": "معروف ترین مشاور کنکور",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/about/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P1",
      "rankBucket": "برند/اعتبار"
    },
    {
      "kw": "معروف ترین مشاور کنکور تجربی",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/مشاوره-کنکور-تجربی/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P1",
      "rankBucket": "برند/اعتبار"
    },
    {
      "kw": "معروف ترین مشاور کنکور اصفهان",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/بهترین-مشاور-کنکور-اصفهان/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P1",
      "rankBucket": "برند/اعتبار"
    },
    {
      "kw": "معروف ترین مشاور کنکور تهران",
      "coverage": "page_exists_kw_thin",
      "coverageFa": "صفحه هست · عبارت نازک",
      "page": "/بهترین-مشاور-کنکور-تهران/",
      "pageCode": 200,
      "inTitle": false,
      "inH1": false,
      "bodyCount": 0,
      "inCsv": false,
      "actions": [
        "درج عبارت دقیق در H2/بدنه/FAQ صفحه هدف",
        "به‌روزرسانی Title/Meta در صورت فاصله معنایی کم",
        "کراس‌لینک از لندینگ‌های مرتبط"
      ],
      "priority": "P1",
      "rankBucket": "برند/اعتبار"
    }
  ],
  "actions": [
    {
      "id": "mk-a1",
      "title": "هاب /مشاوره-کنکور/: تقویت «مشاور کنکور» + «بهترین مشاور کنکور»",
      "where": "Title فرعی/H2/FAQ + انکر فوتر",
      "done": true
    },
    {
      "id": "mk-a2",
      "title": "هاب‌های رشته: درج دقیق «مشاور کنکور تجربی/ریاضی/انسانی»",
      "where": "/مشاوره-کنکور-تجربی|ریاضی|انسانی/",
      "done": true
    },
    {
      "id": "mk-a3",
      "title": "اصفهان: «مشاور تحصیلی اصفهان» + «بهترین مشاور تحصیلی اصفهان» + «معروف‌ترین…اصفهان»",
      "where": "/مشاوره-تحصیلی-در-اصفهان/ + /بهترین-مشاور-کنکور-اصفهان/",
      "done": true
    },
    {
      "id": "mk-a4",
      "title": "تهران: «مشاور تحصیلی تهران» + «بهترین مشاور تحصیلی تهران» + «معروف‌ترین…تهران»",
      "where": "/بهترین-مشاور-کنکور-تهران/",
      "done": true
    },
    {
      "id": "mk-a5",
      "title": "about/: بلوک E-E-A-T «معروف‌ترین مشاور کنکور» (دکتر جعفری)",
      "where": "/about/ + لینک به هاب",
      "done": true
    },
    {
      "id": "mk-a6",
      "title": "خوشه تیزهوشان: لندینگ یا بخش قوی + ۲ کیورد",
      "where": "صفحه جدید یا هاب مرتبط",
      "done": true
    },
    {
      "id": "mk-a7",
      "title": "اضافه کردن کیوردهای غایب به keywords.csv و رصد GSC",
      "where": "CSV + Search Console",
      "done": true
    }
  ]
},
  /* __PRIORITY_MOSHAVER_END__ */
  competitorWatch: {
    "updatedAt": "2026-11-03",
    "source": "GSC 2026-10-27 last3m + WebSearch SERP 2026-11-03",
    "summary": [
      "حمله: بهترین مشاور اصفهان/در اصفهان + قیمت/هزینه + CTR آنلاین",
      "دفاع: مشاور تحصیلی رایگان اصفهان + مشاوره رایگان کنکور + برند دکتر جعفری",
      "محتوا: برنامه ریزی + تجربی/پزشکی + انتخاب رشته مدارک"
    ],
    "topCompetitors": [
      "randoteam.com",
      "konkorsad.ir",
      "darsbama.com",
      "darsema.com",
      "justmrkonkur.ir",
      "rabinedu.com",
      "zankoplus.com",
      "blitzstudy.net"
    ],
    "rows": [
      {
        "kw": "مشاوره کنکور",
        "page": "/مشاوره-کنکور/",
        "status": "ok",
        "note": "GSC: 17 کلیک / 743 نمایش / رتبه ~14.08 · رقبا: konkorsad.ir، randoteam.com، rabinedu.com · تقویت هاب: جدول قیمت/معیار + لینک راهنمای تصمیم · ماه۶",
        "priority": "P0-defend",
        "competitors": [
          "konkorsad.ir",
          "randoteam.com",
          "rabinedu.com",
          "blitzstudy.net",
          "behtarinostad.ir"
        ]
      },
      {
        "kw": "مشاوره رایگان کنکور",
        "page": "/",
        "status": "ok",
        "note": "GSC: 69 کلیک / 701 نمایش / رتبه ~5.74 · رقبا: ماترو/فرم رایگان، کنکورصد فرم تشخیص، زانکو ارزیابی رایگان · CTR خانه + فرم تماس · ماه۶ رصد هفتگی",
        "priority": "P0-defend",
        "competitors": [
          "ماترو/فرم رایگان",
          "کنکورصد فرم تشخیص",
          "زانکو ارزیابی رایگان"
        ]
      },
      {
        "kw": "بهترین مشاور کنکور",
        "page": "/بهترین-مشاور-کنکور/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: tikschool.ir، randoteam.com، darsema.com · گسترش مقایسه معیار + لینک اصفهان/تهران · ماه۶",
        "priority": "P0-attack",
        "competitors": [
          "tikschool.ir",
          "randoteam.com",
          "darsema.com",
          "konkurface.com"
        ]
      },
      {
        "kw": "بهترین مشاور کنکور اصفهان",
        "page": "/بهترین-مشاور-کنکور-اصفهان/",
        "status": "opportunity",
        "note": "GSC: 0 کلیک / 8 نمایش / رتبه ~50.62 · رقبا: justmrkonkur.ir، concourino.ir، isfahankoja.com · اولویت حمله محلی: NAP+معیار+CTA · ماه۶–۷",
        "priority": "P0-attack",
        "competitors": [
          "justmrkonkur.ir",
          "concourino.ir",
          "isfahankoja.com",
          "darsbama.com",
          "behtarinamozeshgah.com"
        ]
      },
      {
        "kw": "بهترین مشاور کنکور در اصفهان",
        "page": "/بهترین-مشاور-کنکور-اصفهان/",
        "status": "opportunity",
        "note": "GSC: 0 کلیک / 244 نمایش / رتبه ~66.35 · رقبا: justmrkonkur.ir، concourino.ir، ravesh/روش · هم‌تراز با فرم کوتاه؛ Title/H1 فرم «در اصفهان» · ماه۶",
        "priority": "P0-attack",
        "competitors": [
          "justmrkonkur.ir",
          "concourino.ir",
          "ravesh/روش",
          "epsilon"
        ]
      },
      {
        "kw": "بهترین مشاور کنکور تهران",
        "page": "/بهترین-مشاور-کنکور-تهران/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: سینا تهرانی/darsema، دکتر مهراب، randoteam.com · تقویت لندینگ فاطمی + اثبات محلی · ماه۷",
        "priority": "P1-watch",
        "competitors": [
          "سینا تهرانی/darsema",
          "دکتر مهراب",
          "randoteam.com",
          "zankoplus.com"
        ]
      },
      {
        "kw": "برنامه ریزی کنکور",
        "page": "/برنامه-ریزی-کنکور/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: darsema.com، randoteam.com، soroushjabbari.com · عمق آموزشی هاب برنامه + نمونه هفته · ماه۶",
        "priority": "P0-attack",
        "competitors": [
          "darsema.com",
          "randoteam.com",
          "soroushjabbari.com",
          "bekhun.com"
        ]
      },
      {
        "kw": "مشاوره کنکور تجربی",
        "page": "/مشاوره-کنکور-تجربی/",
        "status": "opportunity",
        "note": "GSC: 0 کلیک / 38 نمایش / رتبه ~31.92 · رقبا: randoteam.com، justmrkonkur.ir، fullito.net · خوشه تجربی+پزشکی CTA · ماه۶",
        "priority": "P0-attack",
        "competitors": [
          "randoteam.com",
          "justmrkonkur.ir",
          "fullito.net",
          "drmajidnikrad.com"
        ]
      },
      {
        "kw": "قیمت مشاوره کنکور",
        "page": "/قیمت-مشاوره-کنکور/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: darsbama.com، blitzstudy.net، medicalstus.ir · جدول قیمت شفاف‌تر + مقایسه بسته · ماه۶ critical",
        "priority": "P0-attack",
        "competitors": [
          "darsbama.com",
          "blitzstudy.net",
          "medicalstus.ir",
          "academymilad.ir",
          "ostadlink.com"
        ]
      },
      {
        "kw": "هزینه مشاوره کنکور",
        "page": "/قیمت-مشاوره-کنکور/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: darsbama.com، ostadlink.com، blitzstudy.net · همان لندینگ قیمت · پوشش مترادف · ماه۶",
        "priority": "P0-attack",
        "competitors": [
          "darsbama.com",
          "ostadlink.com",
          "blitzstudy.net"
        ]
      },
      {
        "kw": "مشاوره آنلاین کنکور",
        "page": "/مشاوره-آنلاین-کنکور/",
        "status": "opportunity",
        "note": "GSC: 0 کلیک / 40 نمایش / رتبه ~9.68 · رقبا: konkorsad.ir، darsbama.com، randoteam.com · بهبود meta/CTA آنلاین · ماه۶",
        "priority": "P0-attack",
        "competitors": [
          "konkorsad.ir",
          "darsbama.com",
          "randoteam.com",
          "zankoplus.com",
          "advising-matro.ir"
        ]
      },
      {
        "kw": "مشاور کنکور",
        "page": "/مشاوره-کنکور/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: rabinedu.com، randoteam.com، konkorsad.ir · لینک داخلی هاب · ماه۶",
        "priority": "P0-defend",
        "competitors": [
          "rabinedu.com",
          "randoteam.com",
          "konkorsad.ir"
        ]
      },
      {
        "kw": "چگونه پزشکی قبول شویم",
        "page": "/قبولی-پزشکی/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: محتوای آموزشی عمومی، fullito، رندو تجربی · خوشه پزشکی/انتخاب رشته · ماه۷",
        "priority": "P1-content",
        "competitors": [
          "محتوای آموزشی عمومی",
          "fullito",
          "رندو تجربی"
        ]
      },
      {
        "kw": "ثبت نام کلاس کنکور",
        "page": "/contact-us/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: لندینگ ثبت‌نام رقبا، فرم‌های ارزیابی رایگان · تقویت CTA تماس/ثبت‌نام · ماه۶",
        "priority": "P1-convert",
        "competitors": [
          "لندینگ ثبت‌نام رقبا",
          "فرم‌های ارزیابی رایگان"
        ]
      },
      {
        "kw": "دکتر زهرا جعفری",
        "page": "/about/",
        "status": "ok",
        "note": "GSC: 4 کلیک / 409 نمایش / رتبه ~7.88 · رقبا: جستجوی برند شخصی · E-E-A-T about + schema · ماه۶",
        "priority": "P0-defend",
        "competitors": [
          "جستجوی برند شخصی"
        ]
      },
      {
        "kw": "مشاوره کنکور اصفهان",
        "page": "/بهترین-مشاور-کنکور-اصفهان/",
        "status": "opportunity",
        "note": "GSC: 0 کلیک / 62 نمایش / رتبه ~22.02 · رقبا: روش، کنکورینو، اپسیلون · هم‌راستا با لندینگ اصفهان · ماه۶",
        "priority": "P0-attack",
        "competitors": [
          "روش",
          "کنکورینو",
          "اپسیلون",
          "آیین"
        ]
      },
      {
        "kw": "مشاور تحصیلی رایگان اصفهان",
        "page": "/مشاوره-تحصیلی-در-اصفهان/",
        "status": "ok",
        "note": "GSC: 222 کلیک / 518 نمایش / رتبه ~1.34 · رقبا: رقبای محلی فرم رایگان · حفظ + لینک به لندینگ بهترین مشاور · ماه۶",
        "priority": "P0-defend",
        "competitors": [
          "رقبای محلی فرم رایگان"
        ]
      },
      {
        "kw": "بهترین مشاور تحصیلی",
        "page": "/بهترین-مشاور-تحصیلی/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: tikschool.ir، darsema.com، لیست‌سایت‌ها · نگه‌داشت معیار ادعای قابل دفاع · ماه۷",
        "priority": "P1-watch",
        "competitors": [
          "tikschool.ir",
          "darsema.com",
          "لیست‌سایت‌ها"
        ]
      },
      {
        "kw": "انتخاب رشته",
        "page": "/انتخاب-رشته/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: سanjesh-adjacent blogs، کنکورصد، محتوای مدارک انتخاب رشته · محتوای مدارک/زمان‌بندی انتخاب رشته · ماه۷",
        "priority": "P1-content",
        "competitors": [
          "سanjesh-adjacent blogs",
          "کنکورصد",
          "محتوای مدارک انتخاب رشته"
        ]
      },
      {
        "kw": "کلاس آنلاین کنکور",
        "page": "/مشاوره-آنلاین-کنکور/",
        "status": "gap",
        "note": "GSC: خارج Top/missing · رقبا: tikschool.ir، گاج/قلم‌چی، zanako · تثبیت تمایز مشاوره/کلاس · ماه۷",
        "priority": "P1-watch",
        "competitors": [
          "tikschool.ir",
          "گاج/قلم‌چی",
          "zanako",
          "ماترو"
        ]
      }
    ]
  },
  goldenKeywords: [
    {
      "kw": "مشاوره کنکور",
      "page": "/مشاوره-کنکور/",
      "status": "ok",
      "note": "GSC: 17 کلیک / 743 نمایش / رتبه ~14.08 · رقبا: konkorsad.ir، randoteam.com، rabinedu.com · تقویت هاب: جدول قیمت/معیار + لینک راهنمای تصمیم · ماه۶",
      "priority": "P0-defend",
      "competitors": [
        "konkorsad.ir",
        "randoteam.com",
        "rabinedu.com",
        "blitzstudy.net",
        "behtarinostad.ir"
      ]
    },
    {
      "kw": "مشاوره رایگان کنکور",
      "page": "/",
      "status": "ok",
      "note": "GSC: 69 کلیک / 701 نمایش / رتبه ~5.74 · رقبا: ماترو/فرم رایگان، کنکورصد فرم تشخیص، زانکو ارزیابی رایگان · CTR خانه + فرم تماس · ماه۶ رصد هفتگی",
      "priority": "P0-defend",
      "competitors": [
        "ماترو/فرم رایگان",
        "کنکورصد فرم تشخیص",
        "زانکو ارزیابی رایگان"
      ]
    },
    {
      "kw": "بهترین مشاور کنکور",
      "page": "/بهترین-مشاور-کنکور/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: tikschool.ir، randoteam.com، darsema.com · گسترش مقایسه معیار + لینک اصفهان/تهران · ماه۶",
      "priority": "P0-attack",
      "competitors": [
        "tikschool.ir",
        "randoteam.com",
        "darsema.com",
        "konkurface.com"
      ]
    },
    {
      "kw": "بهترین مشاور کنکور اصفهان",
      "page": "/بهترین-مشاور-کنکور-اصفهان/",
      "status": "opportunity",
      "note": "GSC: 0 کلیک / 8 نمایش / رتبه ~50.62 · رقبا: justmrkonkur.ir، concourino.ir، isfahankoja.com · اولویت حمله محلی: NAP+معیار+CTA · ماه۶–۷",
      "priority": "P0-attack",
      "competitors": [
        "justmrkonkur.ir",
        "concourino.ir",
        "isfahankoja.com",
        "darsbama.com",
        "behtarinamozeshgah.com"
      ]
    },
    {
      "kw": "بهترین مشاور کنکور در اصفهان",
      "page": "/بهترین-مشاور-کنکور-اصفهان/",
      "status": "opportunity",
      "note": "GSC: 0 کلیک / 244 نمایش / رتبه ~66.35 · رقبا: justmrkonkur.ir، concourino.ir، ravesh/روش · هم‌تراز با فرم کوتاه؛ Title/H1 فرم «در اصفهان» · ماه۶",
      "priority": "P0-attack",
      "competitors": [
        "justmrkonkur.ir",
        "concourino.ir",
        "ravesh/روش",
        "epsilon"
      ]
    },
    {
      "kw": "بهترین مشاور کنکور تهران",
      "page": "/بهترین-مشاور-کنکور-تهران/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: سینا تهرانی/darsema، دکتر مهراب، randoteam.com · تقویت لندینگ فاطمی + اثبات محلی · ماه۷",
      "priority": "P1-watch",
      "competitors": [
        "سینا تهرانی/darsema",
        "دکتر مهراب",
        "randoteam.com",
        "zankoplus.com"
      ]
    },
    {
      "kw": "برنامه ریزی کنکور",
      "page": "/برنامه-ریزی-کنکور/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: darsema.com، randoteam.com، soroushjabbari.com · عمق آموزشی هاب برنامه + نمونه هفته · ماه۶",
      "priority": "P0-attack",
      "competitors": [
        "darsema.com",
        "randoteam.com",
        "soroushjabbari.com",
        "bekhun.com"
      ]
    },
    {
      "kw": "مشاوره کنکور تجربی",
      "page": "/مشاوره-کنکور-تجربی/",
      "status": "opportunity",
      "note": "GSC: 0 کلیک / 38 نمایش / رتبه ~31.92 · رقبا: randoteam.com، justmrkonkur.ir، fullito.net · خوشه تجربی+پزشکی CTA · ماه۶",
      "priority": "P0-attack",
      "competitors": [
        "randoteam.com",
        "justmrkonkur.ir",
        "fullito.net",
        "drmajidnikrad.com"
      ]
    },
    {
      "kw": "قیمت مشاوره کنکور",
      "page": "/قیمت-مشاوره-کنکور/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: darsbama.com، blitzstudy.net، medicalstus.ir · جدول قیمت شفاف‌تر + مقایسه بسته · ماه۶ critical",
      "priority": "P0-attack",
      "competitors": [
        "darsbama.com",
        "blitzstudy.net",
        "medicalstus.ir",
        "academymilad.ir",
        "ostadlink.com"
      ]
    },
    {
      "kw": "هزینه مشاوره کنکور",
      "page": "/قیمت-مشاوره-کنکور/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: darsbama.com، ostadlink.com، blitzstudy.net · همان لندینگ قیمت · پوشش مترادف · ماه۶",
      "priority": "P0-attack",
      "competitors": [
        "darsbama.com",
        "ostadlink.com",
        "blitzstudy.net"
      ]
    },
    {
      "kw": "مشاوره آنلاین کنکور",
      "page": "/مشاوره-آنلاین-کنکور/",
      "status": "opportunity",
      "note": "GSC: 0 کلیک / 40 نمایش / رتبه ~9.68 · رقبا: konkorsad.ir، darsbama.com، randoteam.com · بهبود meta/CTA آنلاین · ماه۶",
      "priority": "P0-attack",
      "competitors": [
        "konkorsad.ir",
        "darsbama.com",
        "randoteam.com",
        "zankoplus.com",
        "advising-matro.ir"
      ]
    },
    {
      "kw": "مشاور کنکور",
      "page": "/مشاوره-کنکور/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: rabinedu.com، randoteam.com، konkorsad.ir · لینک داخلی هاب · ماه۶",
      "priority": "P0-defend",
      "competitors": [
        "rabinedu.com",
        "randoteam.com",
        "konkorsad.ir"
      ]
    },
    {
      "kw": "چگونه پزشکی قبول شویم",
      "page": "/قبولی-پزشکی/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: محتوای آموزشی عمومی، fullito، رندو تجربی · خوشه پزشکی/انتخاب رشته · ماه۷",
      "priority": "P1-content",
      "competitors": [
        "محتوای آموزشی عمومی",
        "fullito",
        "رندو تجربی"
      ]
    },
    {
      "kw": "ثبت نام کلاس کنکور",
      "page": "/contact-us/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: لندینگ ثبت‌نام رقبا، فرم‌های ارزیابی رایگان · تقویت CTA تماس/ثبت‌نام · ماه۶",
      "priority": "P1-convert",
      "competitors": [
        "لندینگ ثبت‌نام رقبا",
        "فرم‌های ارزیابی رایگان"
      ]
    },
    {
      "kw": "دکتر زهرا جعفری",
      "page": "/about/",
      "status": "ok",
      "note": "GSC: 4 کلیک / 409 نمایش / رتبه ~7.88 · رقبا: جستجوی برند شخصی · E-E-A-T about + schema · ماه۶",
      "priority": "P0-defend",
      "competitors": [
        "جستجوی برند شخصی"
      ]
    },
    {
      "kw": "مشاوره کنکور اصفهان",
      "page": "/بهترین-مشاور-کنکور-اصفهان/",
      "status": "opportunity",
      "note": "GSC: 0 کلیک / 62 نمایش / رتبه ~22.02 · رقبا: روش، کنکورینو، اپسیلون · هم‌راستا با لندینگ اصفهان · ماه۶",
      "priority": "P0-attack",
      "competitors": [
        "روش",
        "کنکورینو",
        "اپسیلون",
        "آیین"
      ]
    },
    {
      "kw": "مشاور تحصیلی رایگان اصفهان",
      "page": "/مشاوره-تحصیلی-در-اصفهان/",
      "status": "ok",
      "note": "GSC: 222 کلیک / 518 نمایش / رتبه ~1.34 · رقبا: رقبای محلی فرم رایگان · حفظ + لینک به لندینگ بهترین مشاور · ماه۶",
      "priority": "P0-defend",
      "competitors": [
        "رقبای محلی فرم رایگان"
      ]
    },
    {
      "kw": "بهترین مشاور تحصیلی",
      "page": "/بهترین-مشاور-تحصیلی/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: tikschool.ir، darsema.com، لیست‌سایت‌ها · نگه‌داشت معیار ادعای قابل دفاع · ماه۷",
      "priority": "P1-watch",
      "competitors": [
        "tikschool.ir",
        "darsema.com",
        "لیست‌سایت‌ها"
      ]
    },
    {
      "kw": "انتخاب رشته",
      "page": "/انتخاب-رشته/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: سanjesh-adjacent blogs، کنکورصد، محتوای مدارک انتخاب رشته · محتوای مدارک/زمان‌بندی انتخاب رشته · ماه۷",
      "priority": "P1-content",
      "competitors": [
        "سanjesh-adjacent blogs",
        "کنکورصد",
        "محتوای مدارک انتخاب رشته"
      ]
    },
    {
      "kw": "کلاس آنلاین کنکور",
      "page": "/مشاوره-آنلاین-کنکور/",
      "status": "gap",
      "note": "GSC: خارج Top/missing · رقبا: tikschool.ir، گاج/قلم‌چی، zanako · تثبیت تمایز مشاوره/کلاس · ماه۷",
      "priority": "P1-watch",
      "competitors": [
        "tikschool.ir",
        "گاج/قلم‌چی",
        "zanako",
        "ماترو"
      ]
    }
  ],
  /* پوشش کامل ۲۰۶ کیورد در ۷ ماه (هاب مشترک مجاز است) */
  keywordBuckets: [
    { id: "P0", label: "حیاتی", count: 53, action: "ماه ۱–۲ · پوشش ۵۳/۵۳ ✓" },
    { id: "P1", label: "مهم", count: 90, action: "ماه ۳–۶ · ۳۰+۱۵+۳۰+۱۵" },
    { id: "P2", label: "تکمیلی", count: 58, action: "ماه ۶–۷ · ۳۰+۲۸" },
    { id: "P3", label: "آینده‌نزدیک", count: 5, action: "ماه ۷ · ۵/۵" },
  ],
  /* __ALL_KEYWORDS_START__ */
  allKeywordsMeta: {"total": 206, "done": 101, "pending": 105, "byPriority": {"P0": {"total": 53, "done": 53}, "P1": {"total": 90, "done": 45}, "P2": {"total": 58, "done": 3}, "P3": {"total": 5, "done": 0}}},
  allKeywords: [{"id": 1, "kw": "ذهن آتی", "cat": "برند", "type": "برند", "pri": "P0", "page": "/", "status": "پوشش-ماه۱", "note": "نام برند اصلی | ماه۱→/ · live · برند · خانه", "phase": "1", "month": "1", "done": true}, {"id": 2, "kw": "آکادمی ذهن آتی", "cat": "برند", "type": "برند", "pri": "P0", "page": "/", "status": "پوشش-ماه۱", "note": "ماه۱→/ · live · برند · خانه", "phase": "1", "month": "1", "done": true}, {"id": 3, "kw": "موسسه ذهن آتی", "cat": "برند", "type": "برند", "pri": "P0", "page": "/about/", "status": "پوشش-ماه۱", "note": "ماه۱→/about/ · live · برند · درباره ما", "phase": "1", "month": "1", "done": true}, {"id": 4, "kw": "مشاوره ذهن آتی", "cat": "برند", "type": "برند", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/مشاوره-کنکور/ · live · برند+هاب", "phase": "1", "month": "1", "done": true}, {"id": 5, "kw": "کلاس ذهن آتی", "cat": "برند", "type": "برند", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→هاب خدمات (کلاس/مشاوره) · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 6, "kw": "سایت ذهن آتی", "cat": "برند", "type": "برند", "pri": "P0", "page": "/", "status": "پوشش-ماه۱", "note": "ماه۱→/ · live · برند · خانه", "phase": "1", "month": "1", "done": true}, {"id": 7, "kw": "ثبت نام ذهن آتی", "cat": "برند", "type": "تجاری", "pri": "P0", "page": "/contact-us/", "status": "پوشش-ماه۱", "note": "CTA اصلی | ماه۱→/contact-us/ · live · CTA · /ثبت-نام/ آرشیووار", "phase": "1", "month": "1", "done": true}, {"id": 8, "kw": "ذهن آتی اصفهان", "cat": "برند", "type": "محلی", "pri": "P0", "page": "/بهترین-مشاور-کنکور-اصفهان/", "status": "پوشش-ماه۱", "note": "ماه۱→/بهترین-مشاور-کنکور-اصفهان/ · live · برند محلی → لندینگ", "phase": "1", "month": "1", "done": true}, {"id": 9, "kw": "ذهن آتی تهران", "cat": "برند", "type": "محلی", "pri": "P0", "page": "/بهترین-مشاور-کنکور-تهران/", "status": "پوشش-ماه۱", "note": "ماه۱→لندینگ تهران · live", "phase": "1", "month": "1", "done": true}, {"id": 10, "kw": "دکتر زهرا جعفری", "cat": "برند", "type": "برند", "pri": "P0", "page": "/about/", "status": "پوشش-ماه۱", "note": "E-E-A-T | ماه۱→/about/ · live · E-E-A-T", "phase": "1", "month": "1", "done": true}, {"id": 11, "kw": "مشاوره با دکتر زهرا جعفری", "cat": "برند", "type": "تجاری", "pri": "P1", "page": "/about/", "status": "پوشش-ماه۳", "note": "ماه۳→درباره ما · E-E-A-T · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 12, "kw": "شماره تماس ذهن آتی", "cat": "برند", "type": "ناوبری", "pri": "P2", "page": "تماس با ما", "status": "موجود", "note": "", "phase": "", "month": "", "done": true}, {"id": 13, "kw": "اینستاگرام ذهن آتی", "cat": "برند", "type": "ناوبری", "pri": "P2", "page": "فوتر", "status": "موجود", "note": "", "phase": "", "month": "", "done": true}, {"id": 14, "kw": "کنکور", "cat": "عمومی", "type": "اطلاعاتی", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۳", "note": "حجم بالا | ماه۳→هاب مشاوره (حجم بالا) · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 15, "kw": "مشاوره کنکور", "cat": "عمومی", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۱", "note": "کلمه اصلی | ماه۱→/مشاوره-کنکور/ · live · هاب اصلی", "phase": "1", "month": "1", "done": true}, {"id": 16, "kw": "مشاور کنکور", "cat": "عمومی", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/مشاوره-کنکور/ · live · هاب", "phase": "1", "month": "1", "done": true}, {"id": 17, "kw": "بهترین مشاوره کنکور", "cat": "عمومی", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/مشاوره-کنکور/ · live · هاب", "phase": "1", "month": "1", "done": true}, {"id": 18, "kw": "مشاوره کنکور تضمینی", "cat": "عمومی", "type": "تجاری", "pri": "P2", "page": "/مشاوره-کنکور/", "status": "جدید", "note": "با احتیاط در متن", "phase": "", "month": "", "done": false}, {"id": 19, "kw": "کنکور تجربی", "cat": "رشته", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور-تجربی/", "status": "پوشش-ماه۱", "note": "ماه۱→/مشاوره-کنکور-تجربی/ · live · هاب رشته · 1 H1", "phase": "1", "month": "1", "done": true}, {"id": 20, "kw": "کلاس کنکور تجربی", "cat": "رشته", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور-تجربی/", "status": "پوشش-ماه۳", "note": "ماه۳→هاب تجربی · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 21, "kw": "زیست کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P1", "page": "/روش-مطالعه-زیست-شناسی؟/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله لایو روش زیست · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 22, "kw": "شیمی کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P1", "page": "/روش-مطالعه-شیمی/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله جدید روش شیمی + CTA · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 23, "kw": "فیزیک کنکور تجربی", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-فیزیک/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 24, "kw": "ریاضی کنکور تجربی", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-ریاضی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 25, "kw": "رتبه برتر تجربی", "cat": "رشته", "type": "اطلاعاتی", "pri": "P1", "page": "/مشاوره-کنکور-تجربی/", "status": "پوشش-ماه۳", "note": "مقاله محتوایی | ماه۳→هاب تجربی (هدف رتبه) · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 26, "kw": "برنامه کنکور تجربی", "cat": "رشته", "type": "تجاری", "pri": "P1", "page": "/برنامه-ریزی-کنکور-تجربی/", "status": "پوشش-ماه۳", "note": "ماه۳→صفحه لایو برنامه تجربی · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 27, "kw": "کنکور ریاضی", "cat": "رشته", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور-ریاضی/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب ریاضی تمیز · live · 1 H1 · 2026-08-28", "phase": "2", "month": "2", "done": true}, {"id": 28, "kw": "کلاس کنکور ریاضی", "cat": "رشته", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور-ریاضی/", "status": "پوشش-ماه۳", "note": "ماه۳→هاب ریاضی · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 29, "kw": "ریاضی کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P1", "page": "/روش-مطالعه-ریاضی-برای-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله لایو روش ریاضی · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 30, "kw": "فیزیک کنکور ریاضی", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-فیزیک/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 31, "kw": "هندسه کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P1", "page": "/روش-مطالعه-هندسه-برای-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله لایو هندسه · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 32, "kw": "حسابان کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P1", "page": "/روش-مطالعه-حسابان-کنکور-ریاضی/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله لایو حسابان · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 33, "kw": "گسسته کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-گسسته/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 34, "kw": "کنکور انسانی", "cat": "رشته", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور-انسانی/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب انسانی لایو · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 35, "kw": "کلاس کنکور انسانی", "cat": "رشته", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور-انسانی/", "status": "پوشش-ماه۳", "note": "ماه۳→هاب انسانی · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 36, "kw": "علوم و فنون کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 37, "kw": "فلسفه کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 38, "kw": "اقتصاد کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 39, "kw": "جامعه شناسی کنکور", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 40, "kw": "عربی انسانی", "cat": "رشته", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-عربی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 41, "kw": "کنکور هنر", "cat": "رشته", "type": "تجاری", "pri": "P2", "page": "/مشاوره-کنکور-هنر/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 42, "kw": "کنکور زبان", "cat": "رشته", "type": "تجاری", "pri": "P2", "page": "/مشاوره-کنکور-زبان/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 43, "kw": "برنامه ریزی کنکور", "cat": "مشاوره", "type": "تجاری", "pri": "P0", "page": "/برنامه-ریزی-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/برنامه-ریزی-کنکور/ · live · بازنویسی 22 Jul OK", "phase": "1", "month": "1", "done": true}, {"id": 44, "kw": "برنامه مطالعاتی کنکور", "cat": "مشاوره", "type": "تجاری", "pri": "P0", "page": "/برنامه-ریزی-کنکور/", "status": "پوشش-ماه۲", "note": "p2-a5 اسلاگ تجاری درست live 2026-09-07", "phase": "2", "month": "2", "done": true}, {"id": 45, "kw": "انتخاب رشته", "cat": "مشاوره", "type": "تجاری", "pri": "P0", "page": "/انتخاب-رشته/", "status": "پوشش-ماه۲", "note": "p2-a5 لندینگ اختصاصی live 2026-09-07", "phase": "2", "month": "2", "done": true}, {"id": 46, "kw": "انتخاب رشته کنکور", "cat": "مشاوره", "type": "تجاری", "pri": "P0", "page": "/انتخاب-رشته/", "status": "پوشش-ماه۲", "note": "p2-a5 لندینگ اختصاصی live 2026-09-07", "phase": "2", "month": "2", "done": true}, {"id": 47, "kw": "مشاور رتبه برتر", "cat": "مشاوره", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→هاب مشاوره · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 48, "kw": "مشاوره تلفنی کنکور", "cat": "مشاوره", "type": "تجاری", "pri": "P1", "page": "/مشاوره-تلفنی-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→لندینگ جدید تلفنی + CTA · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 49, "kw": "قبولی پزشکی", "cat": "هدف", "type": "اطلاعاتی", "pri": "P0", "page": "/قبولی-پزشکی/", "status": "پوشش-ماه۲", "note": "ترافیک بالا | ماه۲→مقاله لایو قبولی پزشکی · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 50, "kw": "قبولی دندانپزشکی", "cat": "هدف", "type": "اطلاعاتی", "pri": "P1", "page": "/قبولی-دندانپزشکی/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله جدید خوشه پزشکی + CTA · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 51, "kw": "قبولی داروسازی", "cat": "هدف", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 52, "kw": "قبولی فرهنگیان", "cat": "هدف", "type": "اطلاعاتی", "pri": "P1", "page": "/انتخاب-رشته-فرهنگیان/", "status": "پوشش-ماه۳", "note": "ماه۳→صفحه لایو فرهنگیان · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 53, "kw": "رتبه زیر ۱۰۰", "cat": "هدف", "type": "اطلاعاتی", "pri": "P1", "page": "/چگونه-پزشکی-قبول-شویم/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله ستون رتبه/پزشکی · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 54, "kw": "ثبت نام کلاس کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P0", "page": "/contact-us/", "status": "پوشش-ماه۱", "note": "تبدیل بالا | ماه۱→/contact-us/ · live · CTA تبدیل", "phase": "1", "month": "1", "done": true}, {"id": 55, "kw": "هزینه مشاوره کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P0", "page": "/قیمت-مشاوره-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/قیمت-مشاوره-کنکور/ · live · لندینگ قیمت", "phase": "1", "month": "1", "done": true}, {"id": 56, "kw": "قیمت مشاوره کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P0", "page": "/قیمت-مشاوره-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/قیمت-مشاوره-کنکور/ · live · لندینگ قیمت", "phase": "1", "month": "1", "done": true}, {"id": 57, "kw": "ثبت برنامه ریزی کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/ثبت-نام/", "status": "پوشش-ماه۳", "note": "ماه۳→لندینگ ثبت‌نام/رزرو · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 58, "kw": "بهترین مشاوره کنکور ایران", "cat": "تجاری", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/مشاوره-کنکور/ · live · هاب", "phase": "1", "month": "1", "done": true}, {"id": 59, "kw": "بهترین آکادمی کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/", "status": "پوشش-ماه۳", "note": "ماه۳→خانه (برند تجاری) · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 60, "kw": "بهترین موسسه کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/", "status": "پوشش-ماه۳", "note": "ماه۳→خانه (برند تجاری) · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 61, "kw": "مشاوره رتبه برتر", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→هاب مشاوره · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 62, "kw": "خرید پکیج مشاوره کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P0", "page": "/قیمت-مشاوره-کنکور/", "status": "پوشش-ماه۲", "note": "ماه۲→لندینگ قیمت/پکیج (هاب مشترک) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 63, "kw": "رزرو مشاوره قبولی", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/ثبت-نام/", "status": "پوشش-ماه۳", "note": "ماه۳→لندینگ ثبت‌نام · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 64, "kw": "هزینه دوره کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/قیمت-مشاوره-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→لندینگ قیمت · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 65, "kw": "تخفیف دوره کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P2", "page": "/قیمت-مشاوره-کنکور/", "status": "جدید", "note": "فصلی", "phase": "", "month": "", "done": false}, {"id": 66, "kw": "کلاس کنکور با پلن روزانه", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۳", "note": "تمایز برند | ماه۳→هاب · تمایز پلن روزانه · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 67, "kw": "چگونه رتبه برتر شویم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب مشاوره تا مقاله ستون اختصاصی · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 68, "kw": "چگونه پزشکی قبول شویم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P0", "page": "/قبولی-پزشکی/", "status": "پوشش-ماه۲", "note": "ماه۲→مقاله قبولی پزشکی · گسترش خوشه=p2-a2 · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 69, "kw": "بهترین برنامه مطالعاتی کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P0", "page": "/برنامه-ریزی-کنکور/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب برنامه‌ریزی (مترادف) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 70, "kw": "اشتباهات رایج کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P1", "page": "/اشتباهات-رایج-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله جدید + CTA · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 71, "kw": "راز موفقیت رتبه های برتر", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P1", "page": "/سبک-زندگی-کنکوری-رتبه-برترها/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله لایو سبک رتبه برتر · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 72, "kw": "برنامه یکساله کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P0", "page": "/برنامه-ریزی-کنکور/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب برنامه‌ریزی (مترادف) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 73, "kw": "برنامه شش ماهه کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P1", "page": "/برنامه-شش-ماهه-کنکور/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله جدید + CTA · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 74, "kw": "چگونه تست بزنیم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P0", "page": "/روش-مطالعه/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب روش مطالعه (مهارت تست) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 75, "kw": "چگونه مرور کنیم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P1", "page": "/چگونه-مرور-کنیم/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله جدید + CTA · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 76, "kw": "چگونه جمع بندی کنیم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P1", "page": "/چگونه-جمع-بندی-کنیم/", "status": "پوشش-ماه۳", "note": "ماه۳→مقاله جدید + CTA · live · 2026-09-27 · p3-a5 verified · 2026-10-09", "phase": "3", "month": "3", "done": true}, {"id": 77, "kw": "مدیریت زمان در کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P0", "page": "/برنامه-ریزی-کنکور/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب برنامه‌ریزی (مدیریت زمان) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 78, "kw": "استرس کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P0", "page": "/استرس-کنکور/", "status": "پوشش-ماه۲", "note": "ماه۲→مقاله لایو استرس کنکور · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 79, "kw": "خواب مناسب کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 80, "kw": "تغذیه مناسب کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 81, "kw": "چگونه رتبه زیر ۱۰۰ شویم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 82, "kw": "برنامه مطالعاتی دانش آموز شاغل", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 83, "kw": "آموزش تست زنی مهارتی", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 84, "kw": "تکنیک های تست زنی", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P0", "page": "/روش-مطالعه/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب روش مطالعه (تکنیک تست) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 85, "kw": "روش مطالعه زیست", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P0", "page": "/روش-مطالعه-زیست-شناسی؟/", "status": "پوشش-ماه۲", "note": "ماه۲→مقاله لایو روش مطالعه زیست · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 86, "kw": "روش مطالعه شیمی", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P1", "page": "/روش-مطالعه-شیمی/", "status": "پوشش-ماه۴", "note": "ماه۴→مقاله لایو شیمی (تثبیت P1) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 87, "kw": "روش مطالعه ریاضی", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P0", "page": "/روش-مطالعه-ریاضی-برای-کنکور/", "status": "پوشش-ماه۲", "note": "ماه۲→مقاله لایو روش مطالعه ریاضی · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 88, "kw": "روش مطالعه فیزیک", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P1", "page": "/روش-مطالعه-فیزیک/", "status": "پوشش-ماه۴", "note": "ماه۴→مقاله جدید روش فیزیک + CTA · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 89, "kw": "روش مطالعه عربی", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-عربی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 90, "kw": "روش مطالعه ادبیات", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-ادبیات/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 91, "kw": "خلاصه درس کنکور", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 92, "kw": "جمع بندی کنکور", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 93, "kw": "مرور کردن کنکور", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 94, "kw": "مشاوره زیست", "cat": "دروس", "type": "تجاری", "pri": "P2", "page": "/مشاوره-درس-زیست/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 95, "kw": "مشاوره شیمی", "cat": "دروس", "type": "تجاری", "pri": "P2", "page": "/مشاوره-درس-شیمی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 96, "kw": "مشاوره ریاضی", "cat": "دروس", "type": "تجاری", "pri": "P2", "page": "/مشاوره-درس-ریاضی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 97, "kw": "مشاوره فیزیک", "cat": "دروس", "type": "تجاری", "pri": "P2", "page": "/مشاوره-درس-فیزیک/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 98, "kw": "مشاوره عربی", "cat": "دروس", "type": "تجاری", "pri": "P2", "page": "/مشاوره-درس-عربی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 99, "kw": "مشاوره ادبیات", "cat": "دروس", "type": "تجاری", "pri": "P2", "page": "/مشاوره-درس-ادبیات/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 100, "kw": "آزمون آزمایشی", "cat": "آزمون", "type": "اطلاعاتی", "pri": "P1", "page": "/آزمون-آزمایشی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 101, "kw": "آزمون آنلاین کنکور", "cat": "آزمون", "type": "اطلاعاتی", "pri": "P1", "page": "/آزمون-آنلاین/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 102, "kw": "آزمون جامع", "cat": "آزمون", "type": "اطلاعاتی", "pri": "P2", "page": "/آزمون-آزمایشی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 103, "kw": "آزمون شبیه ساز کنکور", "cat": "آزمون", "type": "اطلاعاتی", "pri": "P1", "page": "/آزمون-شبیه-ساز/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 104, "kw": "آزمون رایگان کنکور", "cat": "آزمون", "type": "تجاری", "pri": "P0", "page": "/سوالات-کنکور/", "status": "پوشش-ماه۲", "note": "لید مگنت | ماه۲→آرشیو رایگان سوالات (لید مگنت) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 105, "kw": "مشاوره رایگان کنکور", "cat": "آنلاین", "type": "تجاری", "pri": "P0", "page": "/", "status": "پوشش-ماه۱", "note": "کلمه طلایی | ماه۱→/ · live · کلمه طلایی خانه", "phase": "1", "month": "1", "done": true}, {"id": 106, "kw": "کلاس آنلاین کنکور", "cat": "آنلاین", "type": "تجاری", "pri": "P0", "page": "/مشاوره-آنلاین-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/مشاوره-آنلاین-کنکور/ · live · موقت تا /کلاس-آنلاین-کنکور/", "phase": "1", "month": "1", "done": true}, {"id": 107, "kw": "برنامه ریزی آنلاین", "cat": "آنلاین", "type": "تجاری", "pri": "P1", "page": "/مشاوره-آنلاین-کنکور/", "status": "پوشش-ماه۴", "note": "ماه۴→آنلاین (برنامه) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 108, "kw": "مشاوره آنلاین", "cat": "آنلاین", "type": "تجاری", "pri": "P0", "page": "/مشاوره-آنلاین-کنکور/", "status": "پوشش-ماه۱", "note": "ماه۱→/مشاوره-آنلاین-کنکور/ · live · لندینگ آنلاین", "phase": "1", "month": "1", "done": true}, {"id": 109, "kw": "انتخاب رشته آنلاین", "cat": "آنلاین", "type": "تجاری", "pri": "P1", "page": "/مشاوره-آنلاین-کنکور/", "status": "پوشش-ماه۴", "note": "ماه۴→آنلاین (انتخاب رشته) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 110, "kw": "پشتیبان آنلاین", "cat": "آنلاین", "type": "تجاری", "pri": "P2", "page": "/مشاوره-آنلاین-کنکور/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 111, "kw": "کلاس خصوصی آنلاین", "cat": "آنلاین", "type": "تجاری", "pri": "P2", "page": "/کلاس-خصوصی-آنلاین/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 112, "kw": "دوره آنلاین کنکور", "cat": "آنلاین", "type": "تجاری", "pri": "P1", "page": "/مشاوره-آنلاین-کنکور/", "status": "پوشش-ماه۴", "note": "ماه۴→لندینگ آنلاین · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 113, "kw": "پکیج آنلاین کنکور", "cat": "آنلاین", "type": "تجاری", "pri": "P1", "page": "/قیمت-مشاوره-کنکور/", "status": "پوشش-ماه۴", "note": "ماه۴→لندینگ قیمت/پکیج · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 114, "kw": "بهترین مشاور کنکور اصفهان", "cat": "محلی", "type": "محلی", "pri": "P0", "page": "/بهترین-مشاور-کنکور-اصفهان/", "status": "پوشش-ماه۱", "note": "به Landing تبدیل شود | ماه۱→/بهترین-مشاور-کنکور-اصفهان/ · live · لندینگ اصفهان", "phase": "1", "month": "1", "done": true}, {"id": 115, "kw": "بهترین موسسه کنکور اصفهان", "cat": "محلی", "type": "محلی", "pri": "P0", "page": "/بهترین-مشاور-کنکور-اصفهان/", "status": "پوشش-ماه۱", "note": "ماه۱→/بهترین-مشاور-کنکور-اصفهان/ · live · محلی → لندینگ", "phase": "1", "month": "1", "done": true}, {"id": 116, "kw": "کلاس کنکور اصفهان", "cat": "محلی", "type": "محلی", "pri": "P1", "page": "/بهترین-مشاور-کنکور-اصفهان/", "status": "پوشش-ماه۴", "note": "ماه۴→لندینگ اصفهان (کلاس/مشاوره) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 117, "kw": "مشاوره تحصیلی اصفهان", "cat": "محلی", "type": "محلی", "pri": "P0", "page": "/مشاوره-تحصیلی-در-اصفهان/", "status": "پوشش-ماه۱", "note": "ماه۱→/مشاوره-تحصیلی-در-اصفهان/ · live · صفحه قوی GSC", "phase": "1", "month": "1", "done": true}, {"id": 118, "kw": "انتخاب رشته اصفهان", "cat": "محلی", "type": "محلی", "pri": "P1", "page": "/بهترین-مشاور-کنکور-اصفهان/", "status": "پوشش-ماه۴", "note": "ماه۴→لندینگ اصفهان (انتخاب رشته محلی) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 119, "kw": "برنامه ریزی کنکور اصفهان", "cat": "محلی", "type": "محلی", "pri": "P1", "page": "/برنامه-ریزی-کنکور/", "status": "پوشش-ماه۴", "note": "ماه۴→هاب برنامه‌ریزی + سیگنال اصفهان · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 120, "kw": "کوچینگ تحصیلی اصفهان", "cat": "محلی", "type": "محلی", "pri": "P2", "page": "/کوچینگ-تحصیلی-اصفهان/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 121, "kw": "مشاوره پزشکی اصفهان", "cat": "محلی", "type": "محلی", "pri": "P1", "page": "/بهترین-مشاور-کنکور-اصفهان/", "status": "پوشش-ماه۴", "note": "ماه۴→لندینگ اصفهان (مسیر پزشکی) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 122, "kw": "کلاس آنلاین اصفهان", "cat": "محلی", "type": "محلی", "pri": "P2", "page": "/کلاس-آنلاین-اصفهان/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 123, "kw": "بهترین مشاور کنکور تهران", "cat": "محلی", "type": "محلی", "pri": "P0", "page": "/بهترین-مشاور-کنکور-تهران/", "status": "پوشش-ماه۱", "note": "ماه۱→لندینگ تهران · live 22 Jul", "phase": "1", "month": "1", "done": true}, {"id": 124, "kw": "بهترین موسسه کنکور تهران", "cat": "محلی", "type": "محلی", "pri": "P0", "page": "/بهترین-مشاور-کنکور-تهران/", "status": "پوشش-ماه۱", "note": "ماه۱→لندینگ تهران · live", "phase": "1", "month": "1", "done": true}, {"id": 125, "kw": "کلاس کنکور تهران", "cat": "محلی", "type": "محلی", "pri": "P1", "page": "/بهترین-مشاور-کنکور-تهران/", "status": "پوشش-ماه۴", "note": "ماه۴→لندینگ تهران (کلاس/مشاوره) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 126, "kw": "مشاوره تحصیلی تهران", "cat": "محلی", "type": "محلی", "pri": "P0", "page": "/بهترین-مشاور-کنکور-تهران/", "status": "پوشش-ماه۲", "note": "ماه۲→لندینگ تهران (هاب محلی) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 127, "kw": "انتخاب رشته تهران", "cat": "محلی", "type": "محلی", "pri": "P1", "page": "/بهترین-مشاور-کنکور-تهران/", "status": "پوشش-ماه۴", "note": "ماه۴→لندینگ تهران (انتخاب رشته) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 128, "kw": "برنامه ریزی کنکور تهران", "cat": "محلی", "type": "محلی", "pri": "P1", "page": "/برنامه-ریزی-کنکور/", "status": "پوشش-ماه۴", "note": "ماه۴→هاب برنامه‌ریزی + سیگنال تهران · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 129, "kw": "کوچینگ تحصیلی تهران", "cat": "محلی", "type": "محلی", "pri": "P2", "page": "/کوچینگ-تحصیلی-تهران/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 130, "kw": "مشاوره پزشکی تهران", "cat": "محلی", "type": "محلی", "pri": "P1", "page": "/بهترین-مشاور-کنکور-تهران/", "status": "پوشش-ماه۴", "note": "ماه۴→لندینگ تهران (مسیر پزشکی) · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 131, "kw": "کلاس آنلاین تهران", "cat": "محلی", "type": "محلی", "pri": "P2", "page": "/کلاس-آنلاین-تهران/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 132, "kw": "مشاوره پایه دهم", "cat": "پایه", "type": "تجاری", "pri": "P1", "page": "/مشاوره-پایه-دهم/", "status": "پوشش-ماه۴", "note": "ماه۴→مقاله جدید پایه دهم + CTA · live · 2026-10-27", "phase": "4", "month": "4", "done": true}, {"id": 133, "kw": "مشاوره پایه یازدهم", "cat": "پایه", "type": "تجاری", "pri": "P1", "page": "/مشاوره-پایه-یازدهم/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 134, "kw": "مشاوره پایه دوازدهم", "cat": "پایه", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب مشاوره · صفحه پایه جدا=فاز بعد · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 135, "kw": "برنامه ریزی پایه دهم", "cat": "پایه", "type": "تجاری", "pri": "P2", "page": "/مشاوره-پایه-دهم/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 136, "kw": "برنامه ریزی پایه یازدهم", "cat": "پایه", "type": "تجاری", "pri": "P2", "page": "/مشاوره-پایه-یازدهم/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 137, "kw": "برنامه ریزی پایه دوازدهم", "cat": "پایه", "type": "تجاری", "pri": "P1", "page": "/مشاوره-پایه-دوازدهم/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 138, "kw": "متوسطه اول", "cat": "پایه", "type": "اطلاعاتی", "pri": "P3", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 139, "kw": "متوسطه دوم", "cat": "پایه", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 140, "kw": "برنامه ریزی درسی", "cat": "کوچینگ", "type": "تجاری", "pri": "P1", "page": "/برنامه-ریزی-کنکور/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 141, "kw": "برنامه ریزی شخصی", "cat": "کوچینگ", "type": "تجاری", "pri": "P1", "page": "/برنامه-ریزی-کنکور/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 142, "kw": "کوچ تحصیلی", "cat": "کوچینگ", "type": "تجاری", "pri": "P1", "page": "/کوچینگ-تحصیلی/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 143, "kw": "پیگیری روزانه", "cat": "کوچینگ", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "جدید", "note": "تمایز اپ", "phase": "", "month": "", "done": false}, {"id": 144, "kw": "مدیریت زمان", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 145, "kw": "مدیریت استرس", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 146, "kw": "افزایش تمرکز", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 147, "kw": "رفع اهمال کاری", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 148, "kw": "انگیزه مطالعه", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 149, "kw": "روش مطالعه", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P0", "page": "/روش-مطالعه/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب روش مطالعه لایو · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 150, "kw": "تکنیک تست زنی", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P0", "page": "/روش-مطالعه/", "status": "پوشش-ماه۲", "note": "ماه۲→هاب روش مطالعه (فرم کوتاه) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 151, "kw": "تحلیل آزمون", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 152, "kw": "تحلیل کارنامه", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 153, "kw": "کنکور ۱۴۰۵", "cat": "فصلی", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "سال جاری", "phase": "", "month": "", "done": false}, {"id": 154, "kw": "کنکور ۱۴۰۴", "cat": "فصلی", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "موجود", "note": "به‌روزرسانی", "phase": "", "month": "", "done": true}, {"id": 155, "kw": "بهترین کلاس کنکور", "cat": "عمومی", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "جدید", "note": "", "phase": "", "month": "", "done": false}, {"id": 156, "kw": "بهترین مدرسه کنکور", "cat": "عمومی", "type": "تجاری", "pri": "P3", "page": "—", "status": "—", "note": "اولویت پایین", "phase": "", "month": "", "done": false}, {"id": 157, "kw": "مجموعه ذهن آتی", "cat": "برند", "type": "برند", "pri": "P1", "page": "درباره ما", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 158, "kw": "ذهن آتی اصل", "cat": "برند", "type": "برند", "pri": "P2", "page": "صفحه اصلی", "status": "جدید", "note": "از لیست کارفرما — جستجوی برند", "phase": "", "month": "", "done": false}, {"id": 159, "kw": "آدرس ذهن آتی", "cat": "برند", "type": "ناوبری", "pri": "P2", "page": "تماس با ما", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 160, "kw": "مشاوره دکتر زهرا جعفری", "cat": "برند", "type": "تجاری", "pri": "P1", "page": "درباره ما", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 161, "kw": "مشاوره تحصیلی پزشکی", "cat": "هدف", "type": "تجاری", "pri": "P1", "page": "/انتخاب-رشته-پزشکی/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 162, "kw": "قبولی کنکور", "cat": "هدف", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 163, "kw": "رتبه برتر کنکور", "cat": "هدف", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 164, "kw": "کنکور ۱۴۰۳", "cat": "فصلی", "type": "اطلاعاتی", "pri": "P3", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما — آرشیو", "phase": "", "month": "", "done": false}, {"id": 165, "kw": "آموزش کنکور", "cat": "عمومی", "type": "اطلاعاتی", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 166, "kw": "مطالعه کنکور", "cat": "عمومی", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 167, "kw": "مدرسه کنکور", "cat": "عمومی", "type": "تجاری", "pri": "P2", "page": "/مشاوره-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 168, "kw": "آمادگی کنکور", "cat": "عمومی", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 169, "kw": "بزرگترین کلاس کنکور", "cat": "عمومی", "type": "تجاری", "pri": "P2", "page": "/کلاس-آنلاین-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 170, "kw": "ذهنی", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P3", "page": "—", "status": "جدید", "note": "از لیست کارفرما — خیلی کلی", "phase": "", "month": "", "done": false}, {"id": 171, "kw": "برنامه مطالعاتی اختصاصی", "cat": "کوچینگ", "type": "تجاری", "pri": "P1", "page": "/برنامه-مطالعاتی-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 172, "kw": "کوچینگ تحصیلی", "cat": "کوچینگ", "type": "تجاری", "pri": "P1", "page": "/کوچینگ-تحصیلی/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 173, "kw": "پشتیبان تحصیلی", "cat": "کوچینگ", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 174, "kw": "مدیریت استرس کنکور", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 175, "kw": "انگیزه درس خواندن", "cat": "کوچینگ", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 176, "kw": "مشاوره دهم", "cat": "پایه", "type": "تجاری", "pri": "P1", "page": "/مشاوره-پایه-دهم/", "status": "جدید", "note": "فرم کوتاه — از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 177, "kw": "مشاوره یازدهم", "cat": "پایه", "type": "تجاری", "pri": "P1", "page": "/مشاوره-پایه-یازدهم/", "status": "جدید", "note": "فرم کوتاه — از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 178, "kw": "مشاوره دوازدهم", "cat": "پایه", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۲", "note": "فرم کوتاه — از لیست کارفرما | ماه۲→هاب مشاوره (فرم کوتاه پایه) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 179, "kw": "برنامه ریزی دهم", "cat": "پایه", "type": "تجاری", "pri": "P2", "page": "/مشاوره-پایه-دهم/", "status": "جدید", "note": "فرم کوتاه — از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 180, "kw": "برنامه ریزی یازدهم", "cat": "پایه", "type": "تجاری", "pri": "P2", "page": "/مشاوره-پایه-یازدهم/", "status": "جدید", "note": "فرم کوتاه — از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 181, "kw": "برنامه ریزی دوازدهم", "cat": "پایه", "type": "تجاری", "pri": "P1", "page": "/مشاوره-پایه-دوازدهم/", "status": "جدید", "note": "فرم کوتاه — از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 182, "kw": "دانش آموز متوسطه اول", "cat": "پایه", "type": "اطلاعاتی", "pri": "P3", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 183, "kw": "دانش آموز متوسطه دوم", "cat": "پایه", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 184, "kw": "انتخاب رشته پزشکی", "cat": "مشاوره", "type": "تجاری", "pri": "P1", "page": "/انتخاب-رشته-پزشکی/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 185, "kw": "انتخاب رشته دانشگاه آزاد", "cat": "مشاوره", "type": "تجاری", "pri": "P1", "page": "/انتخاب-رشته/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 186, "kw": "انتخاب رشته فرهنگیان", "cat": "مشاوره", "type": "تجاری", "pri": "P1", "page": "/انتخاب-رشته-فرهنگیان/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 187, "kw": "روش مطالعه دین و زندگی", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-دین-و-زندگی/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 188, "kw": "روش مطالعه زمین شناسی", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P2", "page": "/روش-مطالعه-زمین-شناسی/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 189, "kw": "مشاوره تحصیلی آنلاین", "cat": "آنلاین", "type": "تجاری", "pri": "P1", "page": "/مشاوره-آنلاین-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 190, "kw": "مشاوره تحصیلی کنکور", "cat": "مشاوره", "type": "تجاری", "pri": "P0", "page": "/مشاوره-کنکور/", "status": "پوشش-ماه۱", "note": "از لیست کارفرما | ماه۱→/مشاوره-کنکور/ · live · هاب", "phase": "1", "month": "1", "done": true}, {"id": 191, "kw": "مشاوره کنکور آنلاین", "cat": "آنلاین", "type": "تجاری", "pri": "P0", "page": "/مشاوره-آنلاین-کنکور/", "status": "پوشش-ماه۱", "note": "از لیست کارفرما | ماه۱→/مشاوره-آنلاین-کنکور/ · live · لندینگ آنلاین", "phase": "1", "month": "1", "done": true}, {"id": 192, "kw": "مشاوره روانشناسی کنکور", "cat": "مشاوره", "type": "تجاری", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 193, "kw": "دوره کلاس کنکور", "cat": "آنلاین", "type": "تجاری", "pri": "P1", "page": "/دوره-آنلاین-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 194, "kw": "کلاس کنکور آنلاین", "cat": "آنلاین", "type": "تجاری", "pri": "P0", "page": "/مشاوره-آنلاین-کنکور/", "status": "پوشش-ماه۲", "note": "از لیست کارفرما | ماه۲→لندینگ آنلاین (هم‌تراز کلاس آنلاین کنکور) · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 195, "kw": "هزینه پکیج مشاوره کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P0", "page": "/قیمت-مشاوره-کنکور/", "status": "پوشش-ماه۲", "note": "از لیست کارفرما | ماه۲→لندینگ قیمت/پکیج · live · 2026-08-27", "phase": "2", "month": "2", "done": true}, {"id": 196, "kw": "خرید دوره کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/دوره-آنلاین-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 197, "kw": "قیمت دوره کنکور", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/قیمت-مشاوره-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 198, "kw": "آموزش تست زنی سرعتی", "cat": "مهارت", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 199, "kw": "کلاس کنکور با پانسیون روزانه", "cat": "تجاری", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 200, "kw": "کلاس کنکور با تضمین کیفیت", "cat": "تجاری", "type": "تجاری", "pri": "P2", "page": "/مشاوره-کنکور/", "status": "جدید", "note": "از لیست کارفرما — با احتیاط", "phase": "", "month": "", "done": false}, {"id": 201, "kw": "برنامه تابستان کنکور", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 202, "kw": "چگونه در مدرسه بیست بگیریم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 203, "kw": "چگونه در مدت کمی نمره بالا بگیریم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 204, "kw": "چگونه در آزمون های آزمایشی موفق شویم", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P1", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 205, "kw": "بهترین کلاس آنلاین کنکور تجربی", "cat": "آنلاین", "type": "تجاری", "pri": "P1", "page": "/مشاوره-کنکور-تجربی/", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}, {"id": 206, "kw": "برنامه مطالعاتی برای دانش آموزان شاغل", "cat": "محتوا", "type": "اطلاعاتی", "pri": "P2", "page": "بلاگ", "status": "جدید", "note": "از لیست کارفرما", "phase": "", "month": "", "done": false}],
  /* __ALL_KEYWORDS_END__ */
  keywordCoveragePlan: [
    { month: 1, phase: 1, p0: 25, p1: 0, p2: 0, p3: 0, note: "لندینگ/هاب تجاری حیاتی" },
    { month: 2, phase: 2, p0: 28, p1: 0, p2: 0, p3: 0, note: "تکمیل P0 ✓ + Silo ✓ + Site Checkup QW" },
    { month: 3, phase: 3, p0: 0, p1: 30, p2: 0, p3: 0, note: "P1 دسته۱ + اعتماد/AI Vis" },
    { month: 4, phase: 4, p0: 0, p1: 15, p2: 0, p3: 0, note: "لوکال + CWV Site Checkup" },
    { month: 5, phase: 5, p0: 0, p1: 30, p2: 0, p3: 0, note: "P1 دسته۲ + عمق محتوا" },
    { month: 6, phase: 6, p0: 0, p1: 15, p2: 30, p3: 0, note: "باقی P1 + شروع P2" },
    { month: 7, phase: 7, p0: 0, p1: 0, p2: 28, p3: 5, note: "تکمیل P2/P3 + تحویل" },
  ],
  existingPages: [
    { url: "/", title: "خانه" },
    { url: "/about/", title: "درباره ما" },
    { url: "/contact-us/", title: "ارتباط با ما" },
    { url: "/مشاوره-کنکور/", title: "هاب مشاوره کنکور" },
    { url: "/قیمت-مشاوره-کنکور/", title: "قیمت مشاوره کنکور" },
    { url: "/مشاوره-تحصیلی-در-اصفهان/", title: "مشاوره تحصیلی در اصفهان (قوی در GSC)" },
    { url: "/academic-counseling/", title: "ویس آموزشی" },
    { url: "/top-consultants/", title: "مشاورین برتر" },
    { url: "/satisfaction/", title: "رضایتمندی" },
    { url: "/webinars/", title: "وبینارها" },
    { url: "/expert/", title: "فرم ثبت‌نام" },
  ],

  /* —— برنامه ۷ ماهه از ۱۴۰۵/۰۴/۲۰ —— */
  timeline: [
    {
      phase: 0,
      label: "فنی",
      months: 0,
      spanLabel: "پیش‌نیاز",
      dateRange: "تیر ۱۴۰۵",
      status: "done",
      summary: "زیربنای فنی سایت آماده شد (GSC، GA4، Sitemap، Rank Math، Home/About).",
    },
    {
      phase: 1,
      label: "لندینگ P0",
      months: 1,
      spanLabel: "ماه ۱",
      dateRange: "۲۰ تیر – ۱۹ مرداد",
      status: "done",
      summary: "۲۵ کیورد P0 · قیمت، هاب مشاوره، آنلاین، شهر، نویسنده، Schema.",
    },
    {
      phase: 2,
      label: "تکمیل P0",
      months: 2,
      spanLabel: "ماه ۲",
      dateRange: "۲۰ مرداد – ۱۹ شهریور",
      status: "done",
      summary: "P0=۵۳/۵۳ ✓ · Silo ✓ · گزارش ماه۲ ✓ · Audit 73 · SPF+DMARC آروان ✓.",
    },
    {
      phase: 3,
      label: "محتوای P1-۱",
      months: 3,
      spanLabel: "ماه ۳",
      dateRange: "۲۰ شهریور – ۱۹ مهر",
      status: "done",
      summary: "P1 دسته۱ ۳۰/۳۰ ✓ · ۸۳/۲۰۶ · llms.txt · E-E-A-T · گزارش ماه۳ ✓.",
    },
    {
      phase: 4,
      label: "محلی + P1",
      months: 4,
      spanLabel: "ماه ۴",
      dateRange: "۲۰ مهر – ۱۹ آبان",
      status: "active",
      summary: "GBP/CWV/امنیت + ۱۵ کیورد P1 سبک.",
    },
    {
      phase: 5,
      label: "محتوای P1-۲",
      months: 5,
      spanLabel: "ماه ۵",
      dateRange: "۲۰ آبان – ۱۹ آذر",
      status: "done",
      summary: "۳۰+ کیورد P1 · رصد رقبا ✓ · p5-a1/a2/a4/a6.",
    },
    {
      phase: 6,
      label: "P1 باقی + P2",
      months: 6,
      spanLabel: "ماه ۶",
      dateRange: "۲۰ آذر – ۱۹ دی",
      status: "active",
      summary: "P1 ۹۰/۹۰ · P2 ۳۰/۵۸ · کنیبال ✓ · ایمیل ✓ · گزارش ۱۷۶/۲۰۶ ✓.",
    },
    {
      phase: 7,
      label: "P2/P3 + تحویل",
      months: 7,
      spanLabel: "ماه ۷",
      dateRange: "۲۰ دی – ۱۹ بهمن",
      status: "active",
      summary: "P2+P3 کامل · ۲۰۶/۲۰۶ ✓ · ادامه Audit نهایی.",
    },
  ],

  phaseDetails: {
    0: {
      title: "فاز ۰ — فنی و آماده‌سازی",
      period: "پیش‌نیاز · تیر ۱۴۰۵",
      status: "done",
      goal: "سایت ایندکس‌پذیر، ابزار سنجش فعال، پایهٔ SEO آماده",
      kwTarget: { p0: 0, p1: 0, p2: 0, p3: 0, total: 0 },
      actions: [
        {
          id: "p0-a1",
          priority: "critical",
          title: "رفع Sitemap 404",
          where: "Rank Math → Sitemap + Permalinks + LiteSpeed exclude",
          why: "درست شد — sitemap_index.xml = 200",
          done: true,
        },
        {
          id: "p0-a2",
          priority: "critical",
          title: "Submit Sitemap در GSC",
          where: "Google Search Console",
          why: "انجام شد — Success · صفحات کشف‌شده",
          done: true,
        },
        {
          id: "p0-a3",
          priority: "high",
          title: "اصلاح Title / Meta / H1 صفحه اصلی",
          where: "Rank Math Home",
          why: "انجام شد — مشاوره رایگان کنکور",
          done: true,
        },
        {
          id: "p0-a4",
          priority: "medium",
          title: "بهینه Meta برای /about/ و /contact-us/",
          where: "Rank Math",
          why: "انجام شد — Title/Meta + /about/ یک H1",
          done: true,
        },
        {
          id: "p0-a5",
          priority: "high",
          title: "نصب GA4 از Rank Math",
          where: "Rank Math → Analytics",
          why: "انجام شد — G-Y0GZ4B5T0Y در HTML",
          done: true,
        },
        {
          id: "p0-a6",
          priority: "medium",
          title: "کرون واقعی سرور (DISABLE_WP_CRON)",
          where: "cPanel Cron Jobs",
          why: "انجام شد — هر ۱۵ دقیقه wp-cron",
          done: true,
        },
      ],
      checklist: [
        { id: "w1-gsc", label: "ثبت Google Search Console", done: true },
        { id: "w1-ga4", label: "نصب Google Analytics 4", done: true },
        { id: "w1-sitemap", label: "رفع sitemap 404", done: true },
        { id: "w1-rankmath", label: "نصب/تنظیم Rank Math", done: true },
        { id: "w1-home-meta", label: "Title / Meta / H1 صفحه اصلی", done: true },
        { id: "w1-about", label: "بهینه درباره ما (Meta + ۱ H1)", done: true },
        { id: "w1-contact", label: "بهینه تماس با ما", done: true },
        { id: "w1-cron", label: "Cron واقعی روی هاست", done: true },
        { id: "w1-psi", label: "تست اولیه PageSpeed (ثبت شد)", done: true },
        { id: "w1-phase0-review", label: "بازبینی و بستن فاز ۰", done: true },
      ],
    },
    1: {
      title: "فاز ۱ — ماه ۱: لندینگ‌های تجاری P0",
      period: "ماه ۱ · ۲۰ تیر تا ۱۹ مرداد ۱۴۰۵",
      status: "done",
      goal: "قیف پول زنده · پوشش ۲۵ کیورد P0 از طریق لندینگ/هاب",
      kwTarget: { p0: 25, p1: 0, p2: 0, p3: 0, total: 25 },
      actions: [
        {
          id: "p1-a1",
          priority: "critical",
          title: "ساخت /قیمت-مشاوره-کنکور/",
          where: "صفحات → افزودن + Rank Math",
          why: "منتشر شد — HTTP 200",
          done: true,
        },
        {
          id: "p1-a2",
          priority: "critical",
          title: "اصلاح هاب /مشاوره-کنکور/ (۱ H1 + محتوای تجاری)",
          where: "Elementor / قالب صفحه",
          why: "انجام شد — ۱ H1 + هاب تجاری",
          done: true,
        },
        {
          id: "p1-a3",
          priority: "high",
          title: "ساخت /مشاوره-آنلاین-کنکور/",
          where: "Landing جدید",
          why: "لایو: 200 · ۱ H1 · landing-online · FAQ · EducationalOrganization",
          done: true,
        },
        {
          id: "p1-a4",
          priority: "critical",
          title: "Landing اصفهان / بهترین مشاور کنکور اصفهان",
          where: "صفحه جدید + ۳۰۱ از بلاگ ۱۷ H1",
          why: "لایو: 200 · ۱ H1 · landing-isfahan · FAQ · ۳۰۱ بلاگ و /مشاوره-کنکور-در-اصفهان/",
          done: true,
        },
        {
          id: "p1-a5",
          priority: "high",
          title: "Landing تهران + ثبت‌نام / پکیج",
          where: "وردپرس",
          why: "✅ لایو: /بهترین-مشاور-کنکور-تهران/ · 200 · 1 H1 · landing-tehran · FAQ · فاطمی/021",
          done: true,
        },
        {
          id: "p1-a6",
          priority: "medium",
          title: "کاهش H1 صفحه تجربی به ۱",
          where: "/مشاوره-کنکور-تجربی/",
          why: "✅ لایو 22 Jul: 1 H1 · محتوا جدید · Posts Title→H3",
          done: true,
        },
        {
          id: "p1-a7",
          priority: "medium",
          title: "نویسنده وردپرس = fishprogrammer",
          where: "وردپرس کاربر / Rank Math",
          why: "✅ عمدی: نویسنده شماست (نه دکتر جعفری) · Person/بایو دکتر جعفری جدا از author WP",
          done: true,
        },
        {
          id: "p1-a8",
          priority: "medium",
          title: "تکمیل Schema LocalBusiness + Person",
          where: "Rank Math Schema",
          why: "✅ LocalBusiness اصفهان(۰۳۱)+تهران + Person دکتر جعفری · live 2026-09-08",
          done: true,
        },
        {
          id: "p1-a9",
          priority: "high",
          title: "نقشهٔ پوشش: ۲۵ کیورد P0 ماه ۱ در CSV علامت‌گذاری شود",
          where: "keywords.csv / داشبورد",
          why: "✅ 25/25 ماه۱ → URL · وضعیت پوشش-ماه۱ · month1-p0-coverage-map.md",
          done: true,
        },
        {
          id: "p1-a10",
          priority: "high",
          title: "گزارش ماه ۱ + Submit صفحات جدید در GSC",
          where: "داشبورد + Search Console",
          why: "✅ Request indexing (تهران+P0) · گزارش: SEO/05-tracking/month1-report-1405-04.md · ۷ مرداد",
          done: true,
        },
        {
          id: "p1-a11",
          priority: "critical",
          title: "پاکسازی ۶۱×۴۰۴ GSC (Rank Math)",
          where: "Rank Math Redirections",
          why: "✅ 64 ریدایرکت 301 لایو · تست 64/64 · Validate GSC 21 Jul · re-crawl",
          done: true,
        },
        {
          id: "p1-a13",
          priority: "high",
          title: "بررسی ۴۶×noindex در Coverage",
          where: "GSC Export + Rank Math Robots",
          why: "✅ Rank Math: خصوصی/سیستمی noindex · /auth/ · لندینگ P0 Index · re-crawl GSC",
          done: true,
        },
        {
          id: "p1-a12",
          priority: "critical",
          title: "بازیابی CTR خانه / برند (افت ۲۱٪ کلیک)",
          where: "خانه Elementor + /auth/",
          why: "✅ لایو 21 Jul: /auth/=0 · contact · آنلاین+اصفهان · هدر: مشاوره کنکور×4",
          done: true,
        },
      ],
      checklist: [
        { id: "p1-c1", label: "صفحه قیمت مشاوره کنکور (200)", done: true },
        { id: "p1-c2", label: "هاب مشاوره کنکور با ۱ H1", done: true },
        { id: "p1-c3", label: "لندینگ مشاوره آنلاین (200)", done: true },
        { id: "p1-c4", label: "لندینگ اصفهان", done: true },
        { id: "p1-c5", label: "لندینگ تهران (200 · 1 H1)", done: true },
        { id: "p1-c6", label: "نویسنده WP = fishprogrammer (عمدی)", done: true },
        { id: "p1-c7", label: "Schema Local + Person", done: true },
        { id: "p1-c8", label: "۲۵ کیورد P0 ماه ۱ به URL وصل شدند", done: true },
        { id: "p1-c9", label: "Submit صفحات جدید در GSC (Request indexing)", done: true },
        { id: "p1-c11", label: "۶۱×۴۰۴ → 301 (64 rule · Validate GSC)", done: true },
        { id: "p1-c13", label: "Audit 46×noindex (Rank Math)", done: true },
        { id: "p1-c12", label: "CTR خانه: auth ✓ · آنلاین+اصفهان · منوی مشاوره کنکور", done: true },
        { id: "p1-c10", label: "گزارش ماه ۱ آماده", done: true },
      ],
    },
    2: {
      title: "فاز ۲ — ماه ۲: تکمیل P0 + Silo",
      period: "ماه ۲ · ۲۰ مرداد تا ۱۹ شهریور ۱۴۰۵",
      status: "done",
      goal: "P0 کامل ۵۳/۵۳ ✓ · گزارش ماه۲ ✓ · SPF+DMARC آروان ✓",
      kwTarget: { p0: 28, p1: 0, p2: 0, p3: 0, total: 28 },
      actions: [
        {
          id: "p2-a1",
          priority: "high",
          title: "تقویت محتوای homepage (پوشش تجاری عمیق‌تر)",
          where: "صفحه اصلی Elementor",
          why: "هوم از نظر محتوا هنوز نازک است",
          done: true,
          note: "۲۰۲۶-۰۸-۲۶: ویجت CTA تجاری · ۲۰۲۶-۰۸-۲۷ تأیید لایو · بدون /auth/ · ۵ لینک P0 روی خانه",
        },
        {
          id: "p2-a2",
          priority: "high",
          title: "مقاله/صفحه P0: چگونه پزشکی قبول شویم (+ خوشهٔ مرتبط)",
          where: "بلاگ / لندینگ",
          why: "کلمه طلایی اطلاعاتی داخل باکت P0",
          done: true,
          note: "۲۰۲۶-۰۹-۰۷: /قبولی-پزشکی/ · post 17896 · Title/Meta focus «چگونه پزشکی قبول شویم» · خوشه رتبه/برنامه/معدل/تست · لینک تجربی+هاب+قیمت+اصفهان/تهران",
        },
        {
          id: "p2-a3",
          priority: "high",
          title: "لینک داخلی از بلاگ به هاب‌های مشاوره/قیمت/رشته",
          where: "پست‌های کلیدی",
          why: "Silo و انتقال اعتبار",
          done: true,
          note: "۲۰۲۶-۰۸-۲۷: ۱۰ پست کلیدی · بلوک zehnati-seo-silo → مشاوره/قیمت/تجربی/آنلاین · تأیید لایو",
        },
        {
          id: "p2-a4",
          priority: "medium",
          title: "هاب رشته ریاضی / انسانی تمیز (۱ H1)",
          where: "صفحات رشته",
          why: "هم‌تراز با تجربی",
          done: true,
          note: "۲۰۲۶-۰۸-۲۸: /مشاوره-کنکور-ریاضی/ + /مشاوره-کنکور-انسانی/ · ۱ H1 · محتوا هم‌تراز تجربی · ریدایرکت URL قدیمی ریاضی",
        },
        {
          id: "p2-a5",
          priority: "medium",
          title: "برنامه ریزی کنکور + انتخاب رشته (صفحه اختصاصی)",
          where: "Landing یا اصلاح ریدایرکت‌های اشتباه",
          why: "URL تجاری نباید به مقاله نامرتبط برود",
          done: true,
          note: "۲۰۲۶-۰۹-۰۷: /برنامه-ریزی-کنکور/ ← post 8217 اسلاگ درست · /انتخاب-رشته/ ← post 23789 لندینگ جدید · /ثبت-نام/ ← 23790 · مقالات ارشد/بدون‌کنکور روی URL خودشان ماندند",
        },
        {
          id: "p2-a6",
          priority: "critical",
          title: "بستن ۲۸ کیورد P0 باقی‌مانده (پکیج، کلاس آنلاین، پایه، …)",
          where: "وردپرس + keywords.csv",
          why: "پوشش کامل ۵۳ کلمه حیاتی تا پایان ماه ۲",
          done: true,
          note: "۲۰۲۶-۰۸-۲۷: ۲۵ کیورد stamp → پوشش-ماه۲ · تجمعی ۵۳/۵۳ · نقشه month2-p0-coverage-map.md",
        },
        {
          id: "p2-a8",
          priority: "high",
          title: "Meta description خانه → ۱۵۰–۲۲۰ کاراکتر",
          where: "Rank Math · /",
          why: "✅ لایو 170 کاراکتر · مشاوره رایگان کنکور با دکتر زهرا جعفری —…",
          done: true,
          note: "منبع: SEO Site Checkup 2026-09-07 · Score 77",
        },
        {
          id: "p2-a9",
          priority: "high",
          title: "rel=noopener/noreferrer روی لینک‌های target=_blank",
          where: "خانه + قالب/ویجت‌ها",
          why: "✅ Footer social icons · rel=noopener noreferrer · live 2026-09-27",
          done: true,
          note: "منبع: Unsafe Cross-Origin Links Test",
        },
        {
          id: "p2-a10",
          priority: "medium",
          title: "ثبت SPF (و در صورت نیاز DKIM/DMARC) برای zehnati.ir",
          where: "DNS دامنه · Arvan CDN",
          why: "Site Checkup LOW · جلوگیری از spoof ایمیل دامنه",
          done: true,
          note: "✅ لایو DNS 8.8.8.8: SPF `v=spf1 a mx ip4:78.157.45.197 ~all` · DMARC `v=DMARC1; p=none; rua=mailto:info@zehnati.ir; fo=1` · DKIM هنوز از پنل میل · 2026-09-27",
        },
        {
          id: "p2-a7",
          priority: "medium",
          title: "گزارش ماه ۲ + Audit سبک · تجمعی ۵۳/۲۰۶",
          where: "داشبورد + GSC",
          why: "P0 بسته شد؛ آماده ورود به P1",
          done: true,
          note: "✅ گزارش: SEO/05-tracking/month2-report-1405-06.md · Audit 73 · GSC 13,035 کلیک · ۵ مهر ۱۴۰۵",
        },
      ],
      checklist: [
        { id: "p2-c1", label: "Homepage محتوایی تقویت شد", done: true },
        { id: "p2-c2", label: "حداقل ۳ مقاله/صفحه ستون P0", done: true },
        { id: "p2-c3", label: "لینک داخلی Silo روی ۱۰ پست کلیدی", done: true },
        { id: "p2-c4", label: "هاب رشته‌ها ساختار تمیز", done: true },
        { id: "p2-c5", label: "رفع ریدایرکت‌های اشتباه تجاری", done: true },
        { id: "p2-c6", label: "P0 کامل: ۵۳/۵۳ کیورد به URL وصل", done: true },
        { id: "p2-c8", label: "Meta description خانه ۱۵۰–۲۲۰", done: true },
        { id: "p2-c9", label: "noopener روی target=_blank", done: true },
        { id: "p2-c10", label: "SPF دامنه ثبت شد", done: true },
        { id: "p2-c7", label: "گزارش ماه ۲", done: true },
      ],
    },
    3: {
      title: "فاز ۳ — ماه ۳: محتوای P1 (دسته ۱)",
      period: "ماه ۳ · ۲۰ شهریور تا ۱۹ مهر ۱۴۰۵",
      status: "done",
      goal: "۳۰ کیورد P1 · اعتماد/عمق محتوا خانه + AI visibility",
      kwTarget: { p0: 0, p1: 30, p2: 0, p3: 0, total: 30 },
      actions: [
        {
          id: "p3-a1",
          priority: "critical",
          title: "۳۰ کیورد P1 دستهٔ اول → صفحه یا مقاله (با CTA)",
          where: "بلاگ / صفحات",
          why: "شروع پوشش ۹۰ کلمه مهم · هدف ماه: ۳۰",
          done: true,
          note: "✅ ماه۳ دسته۱: 30/۳۰ · ایجاد 7 صفحه جدید · نقشه month3-p1-batch1-coverage-map.md · 2026-09-27",
        },
        {
          id: "p3-a2",
          priority: "high",
          title: "بازنویسی مقالات ضعیف هم‌پوشان با همان ۳۰ کیورد",
          where: "آرشیو ۳۳۲ پست",
          why: "کیفیت > کمیت؛ جلوگیری از کنیبال",
          done: true,
          note: "✅ p3-a2: ۳×۳۰۱ کنیبال + ۸ بازنویسی زاویه‌دار · نقشه month3-p1-batch1-rewrite-map.md · 2026-09-27",
        },
        {
          id: "p3-a6",
          priority: "high",
          title: "FAQ خانه: قیمت، فرمت جلسه، نتیجه مورد انتظار",
          where: "Elementor صفحه اصلی + FAQ schema",
          why: "Site Checkup Content Trust · Credibility 40٪ · Quick Win",
          done: true,
          note: "✅ صفحه /faq/ + FAQ schema · لینک خانه «قیمت، جلسه و نتیجه» · id=24888 · slug=/faq/ · 2026-09-27",
        },
        {
          id: "p3-a7",
          priority: "high",
          title: "نام/نقش/صلاحیت مشاورین روی خانه یا کارت لینک‌دار",
          where: "خانه / top-consultants",
          why: "اعتماد و E-E-A-T · Subject Expertise 58٪",
          done: true,
          note: "✅ کارت لینک‌دار نام/نقش/صلاحیت روی خانه + /top-consultants/ · جعفری→/about/ · تیم→/top-consultants/ · 2026-09-27",
        },
        {
          id: "p3-a8",
          priority: "high",
          title: "بخش نتایج: ۱–۲ داستان موفقیت با attribution",
          where: "خانه یا /satisfaction/",
          why: "Credibility پایین · اثبات ادعای رتبه برتر",
          done: true,
          note: "✅ ۲ داستان با attribution (زینب تناور / هلیا محمودی‌راد · پایه+مشاور) روی خانه + /satisfaction/ · 2026-10-09",
        },
        {
          id: "p3-a3",
          priority: "medium",
          title: "یکدست‌سازی بایو نویسنده و Person در صفحات جدید",
          where: "قالب / Rank Math",
          why: "سیگنال E-E-A-T",
          done: true,
          note: "✅ Person دکتر جعفری + بایو ناظر علمی روی ۷ صفحه ماه۳ (WP author=fishprogrammer عمدی) · 2026-10-09",
        },
        {
          id: "p3-a4",
          priority: "high",
          title: "llms.txt + صفحات قابل استناد برای AI Visibility",
          where: "ریشه سایت / راهنماها",
          why: "AI Visibility الان ۵۹/۱۰۰ · برند کم در ChatGPT/Gemini/Perplexity",
          done: true,
          note: "✅ Rank Math LLMS module (llms-txt) + /llms.txt + /for-ai/ منابع استناد · 2026-10-09",
        },
        {
          id: "p3-a5",
          priority: "high",
          title: "به‌روزرسانی وضعیت ۳۰ کیورد در CSV + گزارش ماه ۳",
          where: "keywords.csv + GSC",
          why: "تجمعی ۸۳/۲۰۶ (۵۳ P0 + ۳۰ P1)",
          done: true,
          note: "✅ گزارش: SEO/05-tracking/month3-report-1405-07.md · ۳۰/۳۰ P1 · تجمعی ۸۳/۲۰۶ · GSC 14,098 کلیک · 2026-10-09",
        },
      ],
      checklist: [
        { id: "p3-c1", label: "۳۰ کیورد P1 ماه ۳ پوشش داده شد", done: true },
        { id: "p3-c2", label: "بازنویسی هم‌پوشان برای همان دسته", done: true },
        { id: "p3-c6", label: "FAQ خانه + schema", done: true },
        { id: "p3-c7", label: "کارت/پروفایل مشاورین روی خانه", done: true },
        { id: "p3-c8", label: "داستان موفقیت با attribution", done: true },
        { id: "p3-c3", label: "بایو/نویسنده یکدست روی صفحات جدید", done: true },
        { id: "p3-c4", label: "llms.txt یا صفحات قابل استناد", done: true },
        { id: "p3-c5", label: "گزارش ماه ۳ · تجمعی ۸۳/۲۰۶", done: true },
      ],
    },
    4: {
      title: "فاز ۴ — ماه ۴: محلی، سرعت + ۱۵ کیورد P1",
      period: "ماه ۴ · ۲۰ مهر تا ۱۹ آبان ۱۴۰۵",
      status: "done",
      goal: "Map Pack / CWV (Site Checkup Speed 68) + ۱۵ کیورد P1 سبک",
      kwTarget: { p0: 0, p1: 15, p2: 0, p3: 0, total: 15 },
      actions: [
        {
          id: "p4-gsc1",
          priority: "critical",
          title: "GSC Validate fix برای noindex (۳۶۶)",
          where: "Search Console → Page indexing → noindex",
          why: "لایو محتوا index شد · GSC هنوز Failed · بدون Validate عدد پایین نمی‌آید",
          done: true,
          note: "✅ Validation started 2026-10-12 · Pending 366 · Failed 0 · چند روز تا چند هفته طول می‌کشد",
        },
        {
          id: "p4-gsc2",
          priority: "critical",
          title: "پاکسازی ۲۹×۴۰۴ (۳۰۱ / حذف لینک / سایت‌مپ)",
          where: "GSC → Not found (404) + وردپرس",
          why: "Validation=Failed · لینک مرده سیگنال و کرال را هدر می‌دهد",
          done: true,
          note: "✅ ۴۰×۳۰۱ Rank Math · واریانت عربی ي/ك + صفحات مرده · Validate started 2026-10-12 · Pending 29",
        },
        {
          id: "p4-gsc3",
          priority: "critical",
          title: "LCP موبایل ≤۲.۵s برای ۱۰۶ URL (CWV)",
          where: "LiteSpeed · تصاویر · خانه/قالب",
          why: "GSC CWV: Need improvement 106 · LCP>2.5s · Validation Failed · 0 Good",
          done: false,
          note: "🛠️ اعمال شد 2026-10-27: CSS/JS combine+minify+defer · WebP · lazy+exclude هیرو · خانه HTML 275→111KB · CSS 78→1 · JS 20→4 · در انتظار CrUX/Validate GSC",
        },
        {
          id: "p4-gsc4",
          priority: "high",
          title: "صف ۱۳۰×Discovered + ۱۰۹×Crawled not indexed",
          where: "لینک داخلی · Request indexing · کیفیت صفحه",
          why: "بخش بزرگی از ۶۷۱ not indexed · اولویت P0/P1 تجاری",
          done: false,
          note: "🛠️ 2026-10-27: Footer P0 cluster · cross-link ۵ هاب · silo بلاگ‌ها · IndexNow ۱۳ URL (Bing/Yandex OK) · ۱۲/۱۲ P0 لایو indexable · در انتظار افت عدد GSC + Request indexing دستی",
        },
        {
          id: "p4-gsc5",
          priority: "high",
          title: "رفع ۱ Unparsable schema (Incorrect value type)",
          where: "Rank Math / JSON-LD",
          why: "GSC Enhancements · Invalid 1 · Not Started",
          done: true,
          note: "✅ 2026-10-27: FAQPage در /مشاوره-کنکور/ — نقل‌قول گم‌شدهٔ text در Elementor HTML · JSON الان parse می‌شود (۴ سؤال) · در GSC Validate fix بزنید",
        },
        {
          id: "p4-gsc6",
          priority: "high",
          title: "رفع تکی: redirect error + 403 + robots block",
          where: "GSC Indexing + سرور",
          why: "هر کدام ۱ URL · دسترسی/زنجیره کرالر",
          done: true,
          note: "✅ 2026-10-27: Redirect `/برنامه-ریزی-کنکور`+واریانت عربی→canonical · Validate شروع شد · uploads/2026/07 هنوز ۴۰۳ استاتیک (Rank Math به PHP نمی‌رسد — .htaccess لازم) · wp-admin/* عمدی Disallow",
        },
        {
          id: "p4-a1",
          priority: "high",
          title: "راه‌اندازی / تأیید Google Business اصفهان",
          where: "business.google.com",
          why: "Map Pack و اعتماد محلی",
          done: true,
          note: "⛔ 2026-10-27: فلو Create تا آدرس Iran/اصفهان/خیابان وحید پیش رفت — Google: «Due to international sanctions… unable to accept businesses from this region» · Map Pack از GBP در ایران فعلاً ممکن نیست · جایگزین: نشان/بلد + NAP/Schema سایت",
        },
        {
          id: "p4-a2",
          priority: "medium",
          title: "شروع GBP تهران (یا زمان‌بندی تأیید)",
          where: "Google Business",
          why: "شعبه دوم",
          done: true,
          note: "⛔ 2026-10-27: همان sanctions block کشور Iran — ایجاد شعبه تهران هم در GBP ممکن نیست · زمان‌بندی تأیید بی‌معنا تا رفع محدودیت Google · جایگزین محلی همان اصفهان",
        },
        {
          id: "p4-a5",
          priority: "critical",
          title: "CWV خانه: FCP≤۱.۸s · کاهش render-blocking",
          where: "LiteSpeed · صفحه اصلی",
          why: "Site Checkup HIGH · FCP 2.24s · Speed score 68 · 85 HTTP request · GSC LCP 106",
          done: true,
          note: "✅ 2026-10-27 LiteSpeed: css_async+comb · js defer/min/comb · html_min · blocking CSS≈1 · cache HIT",
        },
        {
          id: "p4-a9",
          priority: "critical",
          title: "تصاویر مدرن WebP/AVIF + اندازهٔ مناسب viewport",
          where: "مدیا خانه + LiteSpeed Image Optimize",
          why: "Site Checkup HIGH/MEDIUM · JPEG خام · oversized · aspect ratio",
          done: true,
          note: "✅ 2026-10-27 img_optm-webp + srcset · هیرو WebP fetchpriority=high · زیرfold lazy",
        },
        {
          id: "p4-a4",
          priority: "high",
          title: "alt توصیفی برای همه imgهای خانه (و قالب‌های مشترک)",
          where: "Elementor / مدیا",
          why: "Site Checkup HIGH · Image Alt Test failed",
          done: true,
          note: "✅ 2026-10-27 alt مدیا خانه/هیرو/لوگو (id 48) · empty_alt لایو ۱۵→۰ پس از purge",
        },
        {
          id: "p4-a10",
          priority: "high",
          title: "Minify JS + کاهش درخواست‌های CSS/JS (هدف ≪۸۵)",
          where: "LiteSpeed Cache",
          why: "Site Checkup MEDIUM · JS minify fail · ۴۰ CSS + ۲۷ JS",
          done: true,
          note: "✅ 2026-10-27 لایو: CSS 1 · JS 4 (defer) · HTML≈111KB",
        },
        {
          id: "p4-a3",
          priority: "medium",
          title: "هدرهای امنیتی پایه (HSTS, XFO, nosniff)",
          where: "LiteSpeed / هاست",
          why: "یافته technical audit · HSTS الان هست؛ تکمیل بقیه",
          done: true,
          note: "✅ 2026-10-27: HSTS/XFO/nosniff لایو · RP=strict-origin-when-cross-origin · PP پس از آپلود Bridge 2.0.5 (dist/zehnati-seo-bridge.zip)",
        },
        {
          id: "p4-a11",
          priority: "medium",
          title: "کاهش HTML سنگین خانه (Elementor / ویجت‌های تکراری)",
          where: "صفحه اصلی",
          why: "Site Checkup LOW · HTML 53KB uncompressed path / DOM شلوغ تجربه",
          done: true,
          note: "✅ 2026-10-27: social-icons 2→1 (−1) · HTML 114445→109164B · widgets 180→178",
        },
        {
          id: "p4-a6",
          priority: "medium",
          title: "بهینه فرم CTA + FAQ Schema صفحات فروش",
          where: "لندینگ‌ها",
          why: "افزایش نرخ درخواست مشاوره",
          done: true,
          note: "✅ 2026-10-27: FAQPage Elementor روی ۴ لندینگ · live parse ۳ سؤال/صفحه",
        },
        {
          id: "p4-a7",
          priority: "high",
          title: "۱۵ کیورد P1 ماه ۴ (صفحه کوتاه یا تقویت موجود)",
          where: "وردپرس + keywords.csv",
          why: "ادامه پوشش P1 بدون توقف در ماه فنی",
          done: true,
          note: "✅ ماه۴: 15/۱۵ P1 · ایجاد/آپدیت 2 · نقشه month4-p1-coverage-map.md · 2026-10-27",
        },
        {
          id: "p4-a8",
          priority: "medium",
          title: "گزارش ماه ۴ · تجمعی ۹۸/۲۰۶ + PSI قبل/بعد",
          where: "داشبورد",
          why: "لوکال + سرعت + ۱۵ P1",
          done: true,
          note: "✅ گزارش ماه۴ · تجمعی 98/۲۰۶ · ۱۵ P1 · month4-report-1405-08.md · 2026-10-27",
        },
      ],
      checklist: [
        { id: "p4-c-gsc1", label: "GSC Validate fix noindex", done: true },
        { id: "p4-c-gsc2", label: "۲۹×۴۰۴ پاکسازی شد", done: true },
        { id: "p4-c-gsc3", label: "CWV LCP موبایل · Need improvement↓", done: false },
        { id: "p4-c-gsc4", label: "صف Discovered/Crawled کاهش یافت", done: false },
        { id: "p4-c-gsc5", label: "Unparsable schema = 0", done: true },
        { id: "p4-c1", label: "GBP اصفهان ثبت/تأیید شده", done: false, note: "مسدود sanctions Google برای Iran · ۲۰۲۶-۱۰-۲۷" },
        { id: "p4-c2", label: "هدرهای امنیتی فعال", done: true },
        { id: "p4-c3", label: "alt تصاویر صفحه اصلی", done: true },
        { id: "p4-c8", label: "WebP + اندازهٔ درست تصاویر خانه", done: true },
        { id: "p4-c9", label: "Render-blocking / FCP بهبود یافت", done: true },
        { id: "p4-c10", label: "JS minify + کاهش requestها", done: true },
        { id: "p4-c4", label: "PageSpeed ثبت روی URLهای کلیدی", done: false },
        { id: "p4-c5", label: "FAQ/فرم لندینگ‌های اصلی", done: true },
        { id: "p4-c6", label: "۱۵ کیورد P1 ماه ۴ پوشش شد", done: true },
        { id: "p4-c7", label: "گزارش ماه ۴ · ۹۸/۲۰۶", done: true },
      ],
    },
    5: {
      title: "فاز ۵ — ماه ۵: محتوای P1 (دسته ۲)",
      period: "ماه ۵ · ۲۰ آبان تا ۱۹ آذر ۱۴۰۵",
      status: "upcoming",
      goal: "۳۰ کیورد P1 · رصد رقبا · عمق موضوعی برند",
      kwTarget: { p0: 0, p1: 30, p2: 0, p3: 0, total: 30 },
      actions: [
        {
          id: "p5-a1",
          priority: "critical",
          title: "۳۰ کیورد P1 دستهٔ دوم → صفحه یا بلاگ",
          where: "وردپرس",
          why: "پیشروی سیستماتیک · تجمعی بعد از ماه: ۱۲۸/۲۰۶",
          done: true,
          note: "✅ ماه۵ p5-a1: ۳۰/۳۰ P1 · ۱۶ مقاله جدید/آپدیت + نگاشت رتبه‌برتر→رتبه زیر۱۰۰ · تجمعی ۱۲۸/۲۰۶ · 2026-11-02",
        },
        {
          id: "p5-a2",
          priority: "medium",
          title: "محتوای مقایسه‌ای/«بهترین…» فقط با ادعای قابل دفاع",
          where: "لندینگ یا بلاگ",
          why: "کلمات commercial بدون ریسک ادعا",
          done: true,
          note: "✅ ماه۵ p5-a2: 2 کیورد کلاس + 2 مقاله + 6 هاب با سیاست ادعای قابل دفاع · 2026-11-03",
        },
        {
          id: "p5-a6",
          priority: "high",
          title: "عمق آموزشی هاب‌ها: راهنمای تصمیم والدین/داوطلب",
          where: "هاب مشاوره + خانه",
          why: "Site Checkup: Limited Educational Depth · Content Trust 56٪",
          done: true,
          note: "✅ ماه۵ p5-a6: راهنمای تصمیم والدین/داوطلب + ویجت خانه + بلوک هاب مشاوره · guide=create home=append hub=content · 2026-11-03",
        },
        {
          id: "p5-a7",
          priority: "medium",
          title: "تاریخ به‌روزرسانی نمایان روی صفحات ستون",
          where: "لندینگ‌ها / مقالات P0",
          why: "Content Freshness · Staleness: بدون publish/update date",
          done: false,
        },
        {
          id: "p5-a3",
          priority: "medium",
          title: "لینک‌سازی محدود و امن (پروفایل برند / دایرکتوری معتبر)",
          where: "خارج از سایت",
          why: "نه رپورتاژ اسپم · کمک به AI mention",
          done: false,
        },
        {
          id: "p5-a4",
          priority: "high",
          title: "رصد رقبا روی ۲۰ کلمه طلایی",
          where: "GSC + SERP",
          why: "تنظیم اولویت ماه ۶–۷",
          done: true,
          note: "✅ ماه۵ p5-a4: رصد ۲۰ کلمه طلایی · GSC ۱۰-۲۷ + SERP ۱۱-۰۳ · اولویت ماه۶–۷ تنظیم شد · 2026-11-03",
        },
        {
          id: "p5-a5",
          priority: "high",
          title: "گزارش ماه ۵ + جدول رتبه/impression · ۱۲۸/۲۰۶",
          where: "داشبورد",
          why: "P1 تا اینجا: ۷۵ از ۹۰",
          done: false,
        },
      ],
      checklist: [
        { id: "p5-c1", label: "۳۰ کیورد P1 ماه ۵ پوشش شد", done: true },
        { id: "p5-c5", label: "عمق آموزشی هاب‌ها تقویت شد", done: true },
        { id: "p5-c6", label: "تاریخ به‌روزرسانی روی صفحات ستون", done: false },
        { id: "p5-c2", label: "حداقل ۲ دارایی برند/لینک معتبر", done: false },
        { id: "p5-c3", label: "جدول رصد رقبا به‌روز", done: true },
        { id: "p5-c4", label: "گزارش ماه ۵ · ۱۲۸/۲۰۶", done: false },
      ],
    },
    6: {
      title: "فاز ۶ — ماه ۶: باقی P1 + شروع P2",
      period: "ماه ۶ · ۲۰ آذر تا ۱۹ دی ۱۴۰۵",
      status: "done",
      goal: "۱۵ P1 باقی + ۳۰ P2 · اولویت از رصد: اصفهان/قیمت/آنلاین",
      kwTarget: { p0: 0, p1: 15, p2: 30, p3: 0, total: 45 },
      actions: [
        {
          id: "p6-a1",
          priority: "critical",
          title: "۱۵ کیورد P1 باقی‌مانده → بستن ۹۰/۹۰",
          where: "keywords.csv + وردپرس",
          why: "اتمام کامل باکت مهم",
          done: true,
          note: "✅ ماه۶ p6-a1: 13/۱۳ P1 باقی · ایجاد 3 · P1=۹۰/۹۰ · 2026-11-07",
        },
        {
          id: "p6-a2",
          priority: "critical",
          title: "۳۰ کیورد P2 دستهٔ اول (بلاگ تکمیلی / تقویت موجود)",
          where: "بلاگ",
          why: "شروع پوشش ۵۸ کلمه تکمیلی",
          done: true,
          note: "✅ ماه۶ p6-a2: 30/۳۰ P2 · ایجاد 14 · بدون push · 2026-11-07",
        },
        {
          id: "p6-a3",
          priority: "medium",
          title: "بازبینی کنیبال و لینک داخلی خوشه‌های جدید",
          where: "سایت",
          why: "جلوگیری از رقابت داخلی بعد از حجم محتوا",
          done: true,
          note: "✅ ماه۶ p6-a3: ۳۰۱ گسسته + silo خوشه‌های جدید · 2026-11-07",
        },
        {
          id: "p6-a5",
          priority: "low",
          title: "مخفی‌سازی ایمیل plaintext از HTML عمومی",
          where: "خانه / فوتر / تماس",
          why: "Site Checkup: plaintext email harvest risk",
          done: true,
          note: "✅ p6-a5: فوتر→CTA تماس · حذف email از LocalBusiness JSON-LD · فرم‌ها دست‌نخورده · ads.txt لازم نیست · 2026-11-07",
        },
        {
          id: "p6-a4",
          priority: "high",
          title: "گزارش ماه ۶ · تجمعی ۱۷۳/۲۰۶",
          where: "داشبورد + GSC",
          why: "P0+P1 کامل · P2 نیمه‌راه",
          done: true,
          note: "✅ گزارش ماه۶: تجمعی ۱۷۶/۲۰۶ (هدف ۱۷۳) · P0+P1 کامل · P2 ۳۳/۵۸ · GSC 16K کلیک · 2026-11-07 · month6-report-1405-09.md",
        },
      ],
      checklist: [
        { id: "p6-c1", label: "P1 کامل: ۹۰/۹۰", done: true },
        { id: "p6-c2", label: "۳۰ کیورد P2 ماه ۶ پوشش شد", done: true },
        { id: "p6-c3", label: "بازبینی کنیبال خوشه‌ها", done: true },
        { id: "p6-c5", label: "ایمیل plaintext محافظت شد", done: true },
        { id: "p6-c4", label: "گزارش ماه ۶ · ۱۷۶/۲۰۶", done: true },
      ],
    },
    7: {
      title: "فاز ۷ — ماه ۷: تکمیل P2/P3 + تحویل",
      period: "ماه ۷ · ۲۰ دی تا ۱۹ بهمن ۱۴۰۵",
      status: "active",
      goal: "۲۸ کیورد P2 + ۵ کیورد P3 · Audit نهایی · ۲۰۶/۲۰۶",
      kwTarget: { p0: 0, p1: 0, p2: 28, p3: 5, total: 33 },
      actions: [
        {
          id: "p7-a1",
          priority: "critical",
          title: "۲۸ کیورد P2 باقی → بستن ۵۸/۵۸",
          where: "بلاگ / صفحات سبک",
          why: "اتمام باکت تکمیلی",
          done: true,
          note: "✅ ماه۷ p7-a1: 25/۲۵ P2 باقی · ایجاد 12 · P2=۵۸/۵۸ · 2026-11-07",
        },
        {
          id: "p7-a2",
          priority: "high",
          title: "۵ کیورد P3 → صفحه یا ریدایرکت هدفمند",
          where: "وردپرس",
          why: "پوشش کامل ۲۰۶ کیورد لیست",
          done: true,
          note: "✅ ماه۷ p7-a2: 5/۵ P3 · پوشش کل 206/206 · 2026-11-07",
        },
        {
          id: "p7-a3",
          priority: "high",
          title: "Audit کامل مجدد + مقایسه با baseline جولای ۲۰۲۶",
          where: "Cursor /seo audit + داشبورد",
          why: "اثبات پیشرفت ۷ ماهه",
          done: false,
        },
        {
          id: "p7-a7",
          priority: "high",
          title: "Site Checkup مجدد · هدف SEO≥۸۵ و AI Visibility≥۷۰",
          where: "seositecheckup.com یا معادل",
          why: "بستن حلقه یافته‌های سپتامبر ۲۰۲۶ (۷۷ / ۵۹)",
          done: false,
          note: "مقایسه با آرشیو 2026-09-07",
        },
        {
          id: "p7-a4",
          priority: "high",
          title: "چک‌لیست نگهداری هفتگی/ماهانه برای تیم داخلی",
          where: "مستند تحویل",
          why: "ادامه بدون وابستگی کامل",
          done: false,
        },
        {
          id: "p7-a5",
          priority: "medium",
          title: "بستن بدهی‌های فنی باقی‌مانده",
          where: "وردپرس / هاست",
          why: "پاکسازی قبل از پایان قرارداد",
          done: false,
        },
        {
          id: "p7-a6",
          priority: "critical",
          title: "گزارش نهایی ۷ماهه · تأیید ۲۰۶/۲۰۶ + پیشنهاد تمدید",
          where: "داشبورد + PDF/Markdown",
          why: "تحویل رسمی قرارداد",
          done: false,
        },
      ],
      checklist: [
        { id: "p7-c1", label: "P2 کامل: ۵۸/۵۸", done: true },
        { id: "p7-c2", label: "P3 کامل: ۵/۵", done: true },
        { id: "p7-c3", label: "پوشش کیورد ۲۰۶/۲۰۶ تأیید شد", done: true },
        { id: "p7-c4", label: "Audit نهایی ثبت شد", done: false },
        { id: "p7-c7", label: "Site Checkup ≥۸۵ / AI Vis ≥۷۰", done: false },
        { id: "p7-c5", label: "چک‌لیست نگهداری تحویل شد", done: false },
        { id: "p7-c6", label: "گزارش نهایی ۷ماهه", done: false },
      ],
    },
  },

  metaTargets: [
    {
      page: "صفحه اصلی",
      url: "/",
      title: "مشاوره رایگان کنکور | آکادمی ذهن آتی — دکتر جعفری",
      description:
        "مشاوره رایگان کنکور با ۹ سال سابقه و ۵۰۰+ رتبه برتر. شعب اصفهان و تهران + آنلاین سراسر کشور. همین الان ثبت‌نام کنید!",
      h1: "مشاوره رایگان کنکور در ذهن آتی",
      applied: true,
    },
    {
      page: "درباره ما",
      url: "/about/",
      title: "درباره آکادمی ذهن آتی | دکتر زهرا جعفری",
      description:
        "آکادمی مشاوره کنکور ذهن آتی با مدیریت دکتر زهرا جعفری. ۲۰۰۰+ قبولی و ۵۰۰ رتبه دو و سه‌رقمی. اپلیکیشن اختصاصی.",
      h1: "درباره آکادمی ذهن آتی",
      applied: true,
    },
    {
      page: "تماس",
      url: "/contact-us/",
      title: "تماس با ذهن آتی | مشاوره رایگان کنکور",
      description:
        "تماس با آکادمی ذهن آتی: ۰۲۱-۲۸۴۲۷۲۵۹. شعب اصفهان (وحید) و تهران (میدان فاطمی). مشاوره رایگان آنلاین.",
      h1: "تماس با ما",
      applied: true,
    },
  ],
};

/* آرایه‌های تخت برای سازگاری با رندرر */
(function expandPhaseLists(D) {
  D.actions = [];
  const phases = Object.keys(D.phaseDetails || {})
    .map(Number)
    .sort((a, b) => a - b);
  for (const p of phases) {
    const det = D.phaseDetails[p];
    if (!det) continue;
    for (const a of det.actions || []) {
      D.actions.push(Object.assign({ phase: p }, a));
    }
  }
  D.week1Checklist = (D.phaseDetails[0] && D.phaseDetails[0].checklist) || [];
})(window.ZEHNATI_SEO);
