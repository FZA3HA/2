---
name: fza3ha-portfolio
description: Project rules for FZA3HA Portfolio 2.0 (D:\Projects\FZA3HA-Portfolio). Use for any task touching this project — code, design, content, tests, docs or deployment. Covers the brand identity (APERTURE — single copper signal), design standards, code rules, task workflow, testing requirements, acceptance criteria and reporting format.
---

# FZA3HA Portfolio 2.0 — Project Skill

> المشروع: موقع Personal Brand لـ FZA3HA — Software Engineer.
> المسار: `D:\Projects\FZA3HA-Portfolio` · Stack: React 19 + TypeScript + Vite 8 + Motion + Lucide + React Icons (fa6) + Vitest.
> المستندات المرجعية: `docs/PROJECT_SPEC.md` · `docs/BRAND_GUIDELINES.md` · `docs/DESIGN_SYSTEM.md` · `docs/CONTENT_PLAN.md` · `docs/IMPLEMENTATION_PLAN.md` · `docs/ADD_PROJECT.md`.
> لإضافة مشروع جديد: استخدم Skill `add-project` (`.opencode/skills/add-project/SKILL.md`).

## 1. تعريف المشروع والهدف

بناء هوية رقمية احترافية تعرض FZA3HA ومشاريعه وطريقة تفكيره، وتساعده على جذب العملاء والفرص. الموقع مستقل تمامًا عن الموقع القديم `E:\مواقع\1212` الذي **لا يُعدّل ولا يُنقل ولا يُحذف منه أي شيء** (قراءة فقط).

## 2. الهوية البصرية (ثابتة — APERTURE)

- الاسم: FZA3HA · المسمى: SOFTWARE ENGINEER.
- Style: **APERTURE** — العلامة كفتحة عدسة على عوالم المشاريع · سينمائي / تحريري / تقني · Dark-first دائمًا.
- الألوان الأساسية (`src/styles/tokens.css` هو المصدر الوحيد):
  - الأسطح: `--void`/`--ink #060707` · `--ink-2 #0a0b0b` · `--ink-3 #111413` · `--ink-4 #1a1e1c` · `--paper #040505`.
  - النص: `--chalk #ece6d8` · `--chalk-soft #cfc9ba` · `--muted #a9a496` · `--dim #8a8579` · `--faint #6f6b60` (زخرفي كبير فقط).
  - **إشارة واحدة فقط:** `--beacon #ff4d2e` · hover `#ff6a4f` · deep `#a32c18` · نص فوقها `--beacon-ink #140a06`.
  - `--danger #ff7a66` — للحالات الوظيفية (خطأ) فقط.
  - قنوات الشفافية: `--ink-rgb`, `--chalk-rgb`, `--beacon-rgb`, `--beacon-deep-rgb`.
  - دوسيه Dental داكن (ONE DENTAL LAB فقط): `--sheet #0d100c` · `--sheet-2 #141812` · `--sheet-3 #090b08` · `--sheet-beacon #ff6a44`.
  - عوالم المشاريع عبر `--world-accent`/`--world-glow`/`--world-surface` (inline في `Experience` حسب `src/lib/worlds.ts`).
- **إشارة واحدة لكل الموقع:** ممنوع accent لكل مشروع أو قسم، وممنوع ليموني/نيون أو بنفسجي/وردي AI-style، وممنوع gradients/توهجات مبالغة. العوالم تتميز بالمادة والتكوين والحركة.
- الأيقونات: **أيقونات البراند الرسمية** من `react-icons/fa6` عبر `src/components/SocialIcon.tsx` (GitHub · Instagram · LinkedIn · X · YouTube · Telegram · WhatsApp · Envelope + fallback `FaLink`). Lucide للأيقونات الوظيفية العامة فقط.
- الخطوط: **Fraunces** (Latin display) · **Amiri** (Arabic display عبر fallback) · **IBM Plex Sans Arabic** (body) · **IBM Plex Mono** (ليبلات/فهرس/ميتا).
- اللوجو الرسمي `public/logo/emblem.webp` — **لا تتغيّر هويته** (ممنوع إعادة رسم/قص/تمطيط/إعادة تلوين). يُعرض `object-fit: contain` مع مساحة حماية.
- `favicon.svg`/`monogram.svg` بهوية APERTURE — شكل المونوجرام الفضي محفوظ، للفافيكون والـplaceholder فقط.
- `og.jpg` 1200×630 بالهوية الحالية، و`theme-color` في `index.html` = `#060707`.
- Dark-first دائمًا: كل البيئات داكنة (فحم/أوبسيديان/أزرق ليلي/أخضر داكن/عنابي/برونزي مدخّن) + مشاهد 3D بـReact Three Fiber وشيدرز GLSL.
- حدود رفيعة 1px وزوايا شبه حادة (`--r-sm 3px`) — بدون زجاج/blur أو كروت مدوّرة متكررة.
- **مفيش Custom Cursor** — المؤشر الأصلي فقط.
- **قسم الرحلة محذوف نهائيًا** ولا يوجد قسم بديل يحكيه.

## 3. معايير التصميم

- التزم بالتوكنز في `src/styles/tokens.css` — ممنوع HEX/RGBA ملوّن خارج `tokens.css` (مسموح فقط `rgba(0,0,0,…)` للظلال و`#000` في masks).
- CSS منطقي للـRTL (`margin-inline`, `inset-inline-start`...).
- الحركة جزء من المعنى: حقل الإشارة التفاعلي، Reveal خفيف، hover صغير، Readout lock — وكل الحركات تحترم `prefers-reduced-motion` (وبتدعم `?motion=reduce`).
- حالات كاملة: hover / focus-visible / active / empty / pending / wip.
- Responsive إجباري: 320 · 360 · 375 · 390 · 430 · 768 · 1300+ بصفر overflow أفقي.
- Accessibility: تباين AA، labels، alt وصفي، skip link، **أهداف لمس ≥ 44×44px** على الموبايل، حد أدنى للنصوص المقروءة (الميكرو-ليبلز المونو ≥ ~10px).
- العربي افتراضي، الإنجليزي عبر `/en`.
- كل مشروع له تصميم Case Study مستقل يناسب طبيعته (skyV / Dental / Wedding / Imsakiyah) + `GenericCase` fallback لأي مشروع جديد — كلها بنفس الإشارة القرمزية الواحدة.
- أقسام الرئيسية بالترتيب: APERTURE (الجهاز) · 01 نبذة · 02 أعمال · 03 خبرات · 04 تواصل + Footer.

## 4. قواعد الكود

- TypeScript strict. ممنوع `any` إلا بسبب موثّق.
- `import type` للأنواع (verbatimModuleSyntax).
- مكوّن واحد = مسؤولية واحدة. لا تكرار منطق.
- كل نص واجهة في `i18n.ts` أو `data/` بصيغة `{ar,en}`.
- ممنوع كتابة بيانات مخترعة عن FZA3HA أو مشاريعه أو مهاراته. الناقص يظهر `Pending`.
- ممنوع إضافة AI Agent أو Chatbot أو CMS أو Backend للموقع، وممنوع إنشاء نظام رفع/تخزين ملفات أو برامج. إضافة المشاريع عبر OpenCode فقط (`add-project` skill).
- التلجرام: الرابط الرسمي المتحقق منه `https://t.me/FZA3HA_contact_bot` (`@FZA3HA_contact_bot`) — ممنوع اختراع رابط أو إنشاء بوت جديد.
- فورم التواصل (`src/sections/Contact.tsx`):
  - يرسل عبر Worker اختياري (`VITE_TG_ENDPOINT`) يحمل توكن التلجرام على السيرفر (نص عادي بدون `parse_mode` + honeypot `company` + حدود 80/120/2000)، أو `mailto` fallback.
  - **ممنوع أي Token/Secret في `VITE_` أو كود الواجهة أو التقارير.** الـWorker في `infra/telegram-worker/` والتوكن يُضبط بـ`wrangler secret put` فقط.
  - توكن التواصل القديم كان مكشوفًا في تاريخ Git والحزمة السابقة → لازم Revoke/تدوير من BotFather (بدون طباعة التوكن في المحادثة).
- `src/lib/projectStyle.ts` يحتوي `projectFrame` فقط (app/browser/phone/dual) — ممنوع إضافة ألوان للمشاريع.
- ممنوع تعديل `vite.config.ts` base أو مسارات OG/Sitemap بدون تحديث المتصل بهم (`base` في الإنتاج = `/FZA3HA-Portfolio/`).
- ممنوع إضافة مكتبة جديدة بدون سبب واضح وموافقة ضمنية من الستاك المتفق عليه.
- **ممنوع أي كتابة على `C:`** — أي ملفات مؤقتة/اختبار في `D:\Temp` أو داخل المشروع على `D:`/`E:`.

## 5. طريقة شرح الكود

- اشرح بالعربي المصري المفهوم، مع المصطلح الإنجليزي بين قوسين عند أول ظهور.
- اشرح القرارات التقنية (ليه مش بديل تاني) باختصار.
- لا تغرق المستخدم في كود كامل إلا لو طلبه.

## 6. نظام تنفيذ المهام

1. **Discussion** — اتفق على المطلوب.
2. **Planning** — الملفات المتأثرة والمخاطر.
3. **Implementation** — نطاق المهمة فقط.
4. **Testing** — شغّل الاختبارات/البناء وشوف النتيجة فعلًا.
5. **Code Explanation** — إيه اللي اتغير وليه.
6. **Review** — سجّل النتيجة في التقرير.

## 7. الاختبارات المطلوبة قبل أي تسليم

```powershell
$env:PATH = "D:\Tools\node;$env:PATH"
npm run typecheck
npm test
npm run build
Copy-Item dist\index.html dist\404.html -Force   # مطلوب محليًا كذلك (الـworkflow بيعملها في CI)
```

- أي تعديل UI: افتحه في المتصفح (Production preview) واختبر AR/EN وRTL/LTR والموبايل 320/360/375/390/430 + المنيو المفتوح.
- أي تعديل بيانات: شغّل اختبارات الداتا (`src/data/projects.test.ts`).
- أي تعديل CSS: افحص computed styles + أهداف اللمس + النصوص الصغيرة + الـoverflow + سلامة الصور.
- أي تعديل SEO/HTML: أعد Lighthouse وتأكد Accessibility/Best Practices/SEO = 100.
- Cleanup: احذف أي harness/ملف QA مؤقت من `dist` قبل التسليم.
- ممنوع ادعاء "كله شغال" من غير تنفيذ فعلي.

## 8. شروط القبول لأي مرحلة

- يبني بدون أخطاء Types.
- كل الاختبارات ناجحة.
- بدون Console errors في الصفحات المتأثرة.
- الاتجاهين واللغتين مفحوصين، والموبايل من 320 لـ430 بصفر overflow.
- أهداف اللمس ≥ 44×44px والنصوص الحرجة مقروءة.
- Lighthouse ما ينزلش عن 100 في Accessibility/SEO/Best Practices لو الصفحة اتأثرت.
- التقرير مكتوب.

## 9. صيغة التقرير

كل تسليم يحتوي على:

- **What changed** — الملفات والميزات.
- **How it works** — شرح مختصر.
- **Verification** — أوامر ونتائج حقيقية بأدلة (قياسات/لقطات/مخرجات).
- **Limitations** — غير المفحوص والمخاطر.
- **Next step** — خطوة عملية واحدة.

## 10. نطاق صارم

- لا تعديل خارج `D:\Projects\FZA3HA-Portfolio`.
- لا لمس للمشروع القديم `E:\مواقع\1212` (للقراءة فقط).
- لا نشر أو push أو عمليات خارجية نهائية بدون تأكيد.
- لا حذف ملفات أو تغيير إعدادات خارج نطاق المهمة.
- لو حصل تعارض بين طلب المستخدم وهذه القواعد: اسأل.
