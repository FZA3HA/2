# FZA3HA Portfolio 2.0

الموقع الشخصي لـ **FZA3HA — Software Engineer**: هوية **APERTURE** — العلامة كفتحة عدسة على عوالم المشاريع: مشاهد 3D بـReact Three Fiber وشيدرز GLSL، انتقالات عدسة، تايبوغرافي سيريف تحريري (Fraunces / Amiri / IBM Plex Sans Arabic / IBM Plex Mono)، عربي + إنجليزي، وثيم داكن فقط.

- **Stack:** React 19 · TypeScript · Vite 8 · Three.js · React Three Fiber · Drei · Motion · Lucide · React Icons (`fa6`) · Vitest
- **النشر:** GitHub Pages (Static، بدون Backend) → https://fza3ha.github.io/FZA3HA-Portfolio/
- **المحتوى:** ملفات TypeScript في `src/data/`

> هذا مشروع مستقل تمامًا عن الموقع القديم (`E:\مواقع\1212`). القديم لم يُعدّل (قراءة فقط).

---

## التشغيل محليًا

```powershell
# Node/npm في D:\Tools\node على الجهاز ده
$env:PATH = "D:\Tools\node;$env:PATH"
npm install
npm run dev        # http://localhost:5173
```

## الأوامر

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | سيرفر التطوير |
| `npm run build` | Type-check + بناء الإنتاج في `dist/` |
| `npm run preview` | معاينة نسخة الإنتاج |
| `npm run typecheck` | فحص الأنواع فقط |
| `npm test` | اختبارات الوحدة (Vitest) |

> بعد `npm run build` محليًا انسخ `dist\index.html` إلى `dist\404.html` لتجربة مسارات SPA (الـworkflow بيعملها تلقائيًا في CI).

## الهوية البصرية

- **APERTURE** — المصدر الوحيد للألوان: `src/styles/tokens.css`.
  - خلفيات أوبسيديان: `--void #060707` · `--ink #060707` · `--ink-2 #0a0b0b` · `--ink-3 #111413` · `--ink-4 #1a1e1c` · `--paper #040505`.
  - نص طبشوري: `--chalk #ece6d8` · `--chalk-soft #cfc9ba` · `--muted #a9a496` · `--dim #8a8579`.
  - **إشارة جمرية واحدة فقط:** `--beacon #ff4d2e` (hover `#ff6a4f` · deep `#a32c18` · نص فوقها `#140a06`) — ممنوع accent لكل مشروع أو قسم، وممنوع ليموني/نيون أو بنفسجي/وردي AI-style أو gradients مبالغة.
  - `--danger #ff7a66` للحالات الوظيفية فقط.
  - الدوسيه المدخّن (`--sheet`) خاص بـCase ONE DENTAL LAB فقط، وكل الـCases بيئات داكنة.
- **الخطوط:** Fraunces (لاتيني Display) · Amiri (عربي Display) · IBM Plex Sans Arabic (نص) · IBM Plex Mono (تقني).
- **الأيقونات:** أيقونات البراند الرسمية من `react-icons/fa6` عبر `src/components/SocialIcon.tsx` (GitHub · Instagram · LinkedIn · X · YouTube · Telegram · WhatsApp · Envelope + fallback `FaLink`). Lucide للوظائف العامة فقط.
- اللوجو الرسمي `public/logo/emblem.webp` يُعرض كما هو (`object-fit: contain`).
- `favicon.svg`/`monogram.svg` بهوية APERTURE · `og.jpg` 1200×630 · `theme-color #060707`.

## البنية

```
src/
  components/   Nav · Footer · Intro · Reveal · Background · ProjectCard · Pending · Seo · SocialIcon · Clock
  data/         site.ts · projects.ts · types.ts  ← المحتوى هنا
  hooks/        useLang.tsx · useQuality.ts · useMediaQuery.ts
  layouts/      SiteLayout.tsx
  lib/          i18n.ts · assets.ts · routes.ts · projectStyle.ts · motion.ts · webgl.ts · worlds.ts
  three/        ApertureScene · ApertureRing · World · shaders.ts · types.ts
    worlds/     SkyvWorld · DentalWorld · WeddingWorld · ImsakiyahWorld · OperatorWorld · TransmissionWorld
  pages/        Home · ProjectPage · NotFound
    cases/      SkyvCase · DentalCase · WeddingCase · ImsakiyahCase · GenericCase + parts
  sections/     Experience · About · Work · Expertise · Contact
  styles/       tokens · base · layout · sections · experience · pages
infra/          telegram-worker/ (Worker اختياري للتوكن على السيرفر)
docs/           المواصفات + دليل إضافة المشاريع
reports/        تقارير الاختبارات والقرارات والمعلومات الناقصة
.opencode/      Skills المشروع (fza3ha-portfolio + add-project)
```

## المشاريع

| # | المشروع | Slug | تصميم الـCase | الفريم المصغّر |
| --- | --- | --- | --- | --- |
| 01 | skyV | `skyv` | `.sky` — شيت إصدار/موديول | `app` |
| 02 | ONE DENTAL LABORATORY | `one-dental-lab` | `.dental` — شيت عيادة على سطح داكن مدخّن | `browser` |
| 03 | Wedding Invitation | `wedding-invitation` | `.wedding` — كارت دعوة تحريري | `phone` |
| 04 | FZA3HA Imsakiyah | `imsakiyah` | `.ims` — هلال داكن ونسختين Full + Lite | `dual` |

كل المشاريع بنفس الإشارة الواحدة — التمييز بالتايبوغرافي/التكوين/الفريم. أي مشروع جديد بدون تصميم مخصص بيستخدم `GenericCase` (9 أقسام مرقّمة).

## إضافة مشروع جديد

**عبر OpenCode فقط** (مفيش AI Agent/CMS/Backend جوه الموقع):

- الدليل البشري: [`docs/ADD_PROJECT.md`](docs/ADD_PROJECT.md)
- Skill التشغيل: [`.opencode/skills/add-project/SKILL.md`](.opencode/skills/add-project/SKILL.md)

اختصار: اكتب لـOpenCode «أضف مشروع جديد: <الرابط>» — يفحص الموقع أو ملف البرنامج، يعرض كل معلومة على حدة (مؤكد/غير مؤكد + الدليل)، تستنى موافقتك/رفضك/تعديلك لكل بند، وبعدين يضيفه.

### إضافة يدوية سريعة (للمطوّر)

عدّل `src/data/projects.ts` وأضف عنصر:

```ts
{
  slug: 'my-project',
  name: 'My Project',
  kind: { ar: 'موقع أعمال', en: 'Business Website' },
  category: 'web',            // 'app' | 'web' | 'ai'
  year: '2026',               // '' لو غير مؤكد
  status: 'live',             // 'live' | 'wip'
  summary: { ar: '…', en: '…' },
  image: '/projects/my-project.jpg',
  tags: ['TypeScript'],
  links: [{ label: { ar: 'زيارة الموقع', en: 'Visit site' }, url: 'https://…', kind: 'live' }],
  caseStudy: {
    overview: [{ ar: '…', en: '…' }],
    goal: [], problem: [], solution: [], features: [],
    technologies: [], screenshots: [], challenges: [],
  },
}
```

- أي حقل فاضي بيظهر كبلوك **"بيانات لسه محتاجة"** بدل ما نخترع محتوى.
- اختياري: ضيف شكل الفريم في `src/lib/projectStyle.ts` (`projectFrame` — app/browser/phone/dual فقط) + روابط المشروع في `public/sitemap.xml`.
- لتخصيص تصميم Case: أنشئ `src/pages/cases/<Name>Case.tsx` وسجّله في `caseViews` داخل `src/pages/ProjectPage.tsx` وأضف CSS في `src/styles/pages.css` باستخدام توكنز الهوية فقط.

## النشر على GitHub Pages

1. ريبو `FZA3HA-Portfolio` + Pages → Source = **GitHub Actions**.
2. Push على `main` → `.github/workflows/deploy.yml` يبني وينشر.
3. الموقع: `https://fza3ha.github.io/FZA3HA-Portfolio/`

> الـWorkflow بيحوّل `index.html` إلى `404.html` عشان مسارات الـSPA تفتح مباشرة.

## التواصل والتلجرام

- الإيميل: `fza3ha10@gmail.com` · التلجرام الرسمي: [`@FZA3HA_contact_bot`](https://t.me/FZA3HA_contact_bot)
- الفورم (اسم + إيميل اختياري + رسالة):
  - **الطريقة الآمنة (Worker):** انشر الـWorker الموجود في [`infra/telegram-worker/`](infra/telegram-worker/README.md) — التوكن يبقى Secret على السيرفر — وحط رابطه في `.env`:
    `VITE_TG_ENDPOINT=https://...`
  - من غير الرابط: الفورم يرجع لـ`mailto` (فتح برنامج البريد) بشكل آمن.
  - **مفيش أي Token أو Secret في كود الموقع أو متغيرات `VITE_`** — والرسالة تُرسل نصًا عاديًا بدون `parse_mode` مع honeypot وحدود 80/120/2000.
- **مهم:** التوكن القديم كان مكشوفًا في تاريخ الريبو والحزمة المنشورة سابقًا، ولازم يتعمله Revoke/تدوير من BotFather (مفيش API لإبطاله). التفاصيل في `reports/PENDING_INFORMATION.md`.

## Docs & Reports

- `docs/PROJECT_SPEC.md`
- `docs/BRAND_GUIDELINES.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/CONTENT_PLAN.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/ADD_PROJECT.md`
- `reports/TEST_REPORT.md`
- `reports/DECISIONS_LOG.md`
- `reports/PENDING_INFORMATION.md`
