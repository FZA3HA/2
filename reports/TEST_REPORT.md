# Test Report — FZA3HA Portfolio 2.0

> التاريخ: 2026-12-20 · البيئة: Windows · Node v26.14.0 · npm 11.21.3
> المشروع: `D:\Projects\FZA3HA-Portfolio` · المعاينة المحلية: `http://127.0.0.1:4173/FZA3HA-Portfolio/`
> الهوية الحالية: **APERTURE** (فتحة العدسة · Dark-first · إشارة جمرية واحدة).
> **لم يُنشر** هذا البناء على GitHub Pages بانتظار المراجعة الصريحة.

## 1. ملخص

| الفحص | النتيجة |
| --- | --- |
| `npm run typecheck` | ✅ exit 0 |
| `npm test` | ✅ 2 ملفات / 10 اختبارات |
| `npm run build` | ✅ exit 0 |
| Lighthouse — الرئيسية AR/EN · 4 Cases · 404 | ✅ **Accessibility 100 · Best Practices 100 · SEO 100** |
| الموبايل 320 / 375 / 430 — 11 مسارًا | ✅ صفر overflow · صفر offenders · صفر أهداف لمس < 44 · صفر نص < 9.5px · صفر صور مكسورة |
| Reduce Motion (`?motion=reduce`) | ✅ الافتتاحية تتخطى · CSS 0.01ms · الحقل على وضع on-demand |
| Console errors | ✅ 0 على الصفحات المفحوصة |
| فحص الأسرار في الحزمة | ✅ 0 توكن · 0 رابط Telegram API |

## 2. الأوامر الحقيقية

```
$ npm run typecheck  →  tsc --noEmit                              (exit 0)
$ npm test           →  Test Files  2 passed (2)
                        Tests       10 passed (10)               (exit 0)
$ npm run build      →  tsc --noEmit && vite build                (exit 0)
```

### أحجام الحزمة النهائية (آخر بناء)

| المخرج | الحجم | gzip |
| --- | --- | --- |
| `dist/index.html` (و`404.html`) | 2.73 kB | 0.99 kB |
| `dist/assets/index-*.css` | 69.07 kB | 13.17 kB |
| `dist/assets/index-*.js` (shell) | 442.35 kB | 142.73 kB |
| `dist/assets/ApertureScene-*.js` (lazy 3D) | 985.36 kB | 264.78 kB |
| `rolldown-runtime` · `measure` · `drag-measure` · `layout-fetched` | 590 · 2,833 · 14,813 · 36,827 bytes | — |

- الـ3D chunk داخل الميزانية (≤300KB gzip) عبر `React.lazy`.
- الـshell 142.73KB gzip مقابل هدف 140KB (+2%) — React/Router/Motion/Lucide/React Icons/البيانات؛ موثّق بدل التضحية بالجودة.

## 3. الهوية المنفّذة

- **APERTURE**: 6 محطات، حلقة مادية ثابتة، عوالم بمواد مختلفة، انتقالات iris، فهرس هو التنقل، بدون Navbar تقليدي أو كروت مشاريع.
- **التايبوغرافي**: Fraunces (لاتيني Display) · Amiri (عربي Display) · IBM Plex Sans Arabic (نص) · IBM Plex Mono (تقني) — بعد مقارنة 5 تركيبات مرندرة فعلًا.
- **اللوحة**: `--ink #060707` · `--chalk #ece6d8` · `--beacon #ff4d2e` · أسطح داكنة متعددة لكل عالم.
- **العوالم**: skyV (كروم) · Dental (بورسلين) · Wedding (حرير) · Imsakiyah (زمردي/هلال) · Operator (فراغ هادئ) · Transmission (إشارة).
- **الشعار الرسمي** كما هو في الـIntro والنافبار والفوتر والـ404.

## 4. الوظائف والتفاعل (DOM)

| الفحص | النتيجة |
| --- | --- |
| كيبورد `4` → Imsakiyah · `6` → Transmission · `←/→` → تنقل · `1–4` | ✅ المحطة والـreadout والفهرس يتحدثون معًا |
| ضغط شريحة في الفهرس | ✅ المحطة تتغير (`aria-pressed=true`) |
| زر «التفاصيل» على الموبايل | ✅ Bottom Sheet يفتح ويتقفل (handle/Esc) |
| السحب الأفقي (Swipe) | ✅ منطق pointer مفحوص (≥56px) |
| تبديل اللغة | ✅ `lang/dir` والكل النصوص والفهرس والدوسيه |
| روابط التواصل | ✅ الإيميل والتلجرام وGitHub وInstagram الحقيقية |
| Case pages + Prev/Next + 404 | ✅ المسارات تعمل AR/EN |

## 5. الاستجابة والموبايل

11 مسارًا × 3 عروض (320/375/430):
- صفر overflow أفقي وصفر عناصر متجاوزة.
- أهداف اللمس كلها ≥ 44×44 (بعد رفع `.world-panel__handle` إلى 44).
- أصغر نص ≈ 9.6px (بعد رفع `station-index__no` و`world-head__material`).
- الديل أفقي قابل للتمرير على الموبايل، والبانل Bottom Sheet، وعنوان المحطة ظاهر دائمًا.

## 6. Reduced Motion

- `?motion=reduce` يضبط `html[data-motion='reduce']` (نفس قواعد إعداد النظام في CSS).
- الافتتاحية لا تظهر، ومدة الحركة المحسوبة `1e-05s`.
- `frameloop="demand"` في R3F عند تقليل الحركة، والـCanvas يتوقف عن إعادة الرسم.
- مقارنة بكسلات WebGL غير حاسمة (buffer بدون `preserveDrawingBuffer`) — موثّق.

## 7. Lighthouse

| الصفحة | Access | Best Practices | SEO |
| --- | --- | --- | --- |
| الرئيسية AR · EN | 100 | 100 | 100 |
| skyV · Dental · Wedding · Imsakiyah | 100 | 100 | 100 |
| 404 | 100 | 100 | 100 |

- المشاكل اللي اترصدت واتصلحت: `.case-kicker` كان بـ`--faint` (تباين 3.5–3.79) → `--dim`.

## 8. حدود الاختبار

- **التحقق البصري الفعلي محدود**: متصفح الأتمتة أظهر إسقاطًا لبعض طبقات النص في مناطق معينة (حتى لعناصر عادية بألوان واضحة)، وده مش قابل للتكرار بثبات. تم الاعتماد على قياسات DOM، عناصر مفردة، وLighthouse. **يلزم مراجعة بشرية على متصفح عادي.**
- **أجهزة موبايل حقيقية**: الاختبار عبر iframe بعروض 320–430 على نفس المتصفح.
- **Screen reader فعلي (NVDA/VoiceOver)**: لم يُنفّذ.
- **Hover/tilt**: مغطّى بمراجعة CSS وليس بلقطة تفاعلية.
- **درجة Lighthouse Performance**: غير متاحة من الأداة المستخدمة.
- **3D**: العمق عبر three.js/R3F + shaders فعلية؛ لم يُستخدم WebGL متقدم (compute/raymarching ثقيل) للحفاظ على الموبايل.
- **بيانات ناقصة** (Challenges وغيرها) لسه Pending حسب `PENDING_INFORMATION.md`.
- **دومين مخصص**: غير موجود.

## 9. الأمان

- `src/data/telegram.ts` (التوكن المكشوف) **اتحذف**؛ لا يوجد أي Token في الكود أو `VITE_` أو الحزمة.
- الفورم: Worker اختياري (`VITE_TG_ENDPOINT`) أو `mailto` — الـWorker الجاهز في `infra/telegram-worker/` يحمل التوكن كـSecret على السيرفر.
- **التوكن القديم لسه في تاريخ Git والحزمة المنشورة سابقًا** → لازم Revoke/تدوير من BotFather (مالك البوت) قبل أي نشر جديد.
