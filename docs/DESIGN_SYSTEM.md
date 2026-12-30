# FZA3HA Portfolio 2.0 — Design System

> الهوية: **APERTURE** (العلامة كفتحة عدسة · Dark-first · إشارة جمرية واحدة) · المصدر الفعلي: `src/styles/tokens.css` → `base.css` → `layout.css` → `sections.css` → `experience.css` → `pages.css`.

## 1. المبادئ

1. **العالم من خلال العدسة:** الـCanvas جزء من المعنى؛ كل محطة لها توقيع مادي وحركة مختلفة.
2. **سينمائي + تحريري:** مساحات سلبية ضخمة، ماستهدات سيريف، كابشنز مونو، وشبكة خطوط معمارية.
3. **الحدود الحادة:** مستقيمات وزوايا 2–10px، حدود 1px، بدون زجاج.
4. **الفهرس هو التنقل:** 6 محطات (01–04 مشاريع · 05 المشغّل · 06 الإرسال)، بدون Navbar تقليدي أو كروت مشاريع.
5. **صدق المحتوى:** أي حقل ناقص يظهر `Pending` ولا يُخترع.

## 2. Tokens (`src/styles/tokens.css`)

### الألوان

| المجموعة | Tokens |
| --- | --- |
| الأسطح | `--void/--ink #060707` · `--ink-2 #0a0b0b` · `--ink-3 #111413` · `--ink-4 #1a1e1c` · `--paper #040505` |
| النص | `--chalk #ece6d8` · `--chalk-soft #cfc9ba` · `--muted #a9a496` · `--dim #8a8579` · `--faint #6f6b60` |
| القنوات | `--ink-rgb 6,7,7` · `--chalk-rgb 236,230,216` · `--beacon-rgb 255,77,46` · `--beacon-deep-rgb 163,44,24` |
| الحدود | `--line` · `--line-strong` · `--line-soft` |
| الإشارة | `--beacon #ff4d2e` · `--beacon-hover #ff6a4f` · `--beacon-deep #a32c18` · `--beacon-ink #140a06` · `--beacon-soft` · `--beacon-faint` · `--beacon-line` |
| دلالي | `--danger #ff7a66` |
| الدوسيه | `--sheet #0d100c` · `--sheet-2 #141812` · `--sheet-3 #090b08` · `--sheet-ink #ece6d8` · `--sheet-text #cfc9ba` · `--sheet-muted #a9a496` · `--sheet-dim #8d9283` · `--sheet-beacon #ff6a44` |
| العالم (inline) | `--world-accent` · `--world-glow` · `--world-surface` |

- مفيش accent لكل مشروع: `projectStyle.ts` فيه `projectFrame` فقط.
- كل الأسطح داكنة (Dental كمان).

### Typography

| Token | القيمة |
| --- | --- |
| `--font-display` | `'Fraunces', 'Amiri', Georgia, 'Times New Roman', serif` |
| `--font-body` | `'IBM Plex Sans Arabic', system-ui, …` |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, …` |
| `--leading-display` | 1.36 عربي · 1.02 إنجليزي |
| `--text-xs` … `--text-4xl` | 0.72 → `clamp(2.8rem, 1.2rem + 6vw, 6rem)` |
| `--text-hero` | `clamp(2.2rem, 11.2vw, 10.4rem)` |

- أسماء المحطات: `clamp(2.3rem, 7vw, 6.4rem)` وزن 300 سيريف (العربي Amiri).
- الميكرو-ليبلز المونو ≥ ~9.5px.

### Spacing · Radius · Layout · Motion

- 4px rhythm: `--space-1` → `--space-30`.
- `--r-xs 2` · `--r-sm 3` · `--r-md 4` · `--r-lg 6` · `--r-xl 10` · `--r-full 999`.
- `--container 1320px` · `--gutter clamp(16px, 4vw, 48px)` · `--nav-h 64px` · `--section-pad clamp(80px, 10vw, 150px)`.
- `--ease-out` · `--ease-signal` · `--dur-fast 160ms` · `--dur-mid 300ms` · `--dur-slow 640ms`.

## 3. المعمارية والمكوّنات

| المكوّن | الملف | ملاحظات |
| --- | --- | --- |
| Worlds data | `src/lib/worlds.ts` | 6 محطات + ثيمات + تنقل |
| Scene | `src/three/ApertureScene.tsx` | Canvas واحد، quality tiers، DPR، reduced motion |
| Ring | `src/three/ApertureRing.tsx` | الحلقة المادية الثابتة عبر العوالم |
| World manager | `src/three/World.tsx` | يركّب عالمًا واحدًا حسب المحطة |
| Worlds | `src/three/worlds/*` | skyV · Dental · Wedding · Imsakiyah · Operator · Transmission |
| Shaders | `src/three/shaders.ts` | GLSL كسلاسل (كروم، حرير، غلاف جوي) |
| Experience | `src/sections/Experience.tsx` | الـStage + Index + Panel + Controls + Iris + Swipe + Keyboard |
| Intro | `src/components/Intro.tsx` | افتتاحية سينمائية ≤2.5s |
| Status rail | `src/components/Nav.tsx` + `Clock.tsx` | براند + فهرس + ساعة 12 ساعة + لغة + منيو |
| Sections | `src/sections/About · Work · Expertise · Contact` | تحريري داخل نفس النظام |
| Dossiers | `src/pages/cases/*` + `pages.css` | 4 هويات تحريرية بالمحتوى المعتمد |

## 4. الحالات

- **Hover:** حدود/لون الإشارة + حركة 2–4px.
- **Focus-visible:** outline 2px `--beacon` + offset 3px.
- **Active station:** `aria-pressed="true"` + خلفية إشارة خفيفة.
- **Empty / Pending:** بلوك dashed + ساعة + عنوان.
- **Sending / Sent / Error:** حالات فورم التواصل.

## 5. RTL / LTR

- CSS منطقي فقط، و`dir`/`lang` من المسار.
- الأسهم بتتعكس في RTL، والعربي بلا `letter-spacing`.
- المحتوى اللاتيني معزول (`dir="ltr"`/`unicode-bidi`) والتيكر بـ`direction: ltr`.
- الأرقام والإيميل والهاندل معزولة.

## 6. Accessibility

- تباين AA: `--dim` محسّن لـAA، و`--faint` للزخرفي الكبير فقط.
- Skip link، labels، alt وصفي، `aria-live` للـreadout.
- المنيو Esc، والفورم labels + honeypot.
- أهداف اللمس ≥ 44×44، ولا نص < 9.5px.
- Canvas `aria-hidden` وكل المحتوى في DOM.
- Reduced Motion: frameloop demand + إيقاف الحركة، والـIntro يتخطى.
- Lighthouse Accessibility/Best Practices/SEO = 100.

## 7. Responsive

| Breakpoint | التغيير |
| --- | --- |
| ≤ 1100 | إخفاء حالة التوفر في الشريط |
| ≤ 1020 | About/Contact/Expertise عمود واحد |
| ≤ 920 | روابط الشريط تختفي → منيو، Footer عمودان |
| ≤ 900 | تجربة الموبايل: عنوان المحطة ظاهر، بانل Bottom Sheet، مقياس أفقي، أسهم/سحب |
| ≤ 860 | صفوف المشاريع عمودان، frames تتكدس |
| ≤ 720 | المقياس قابل للتمرير أفقيًا |
| ≤ 640 | البراند مصغّر، الساعة تختفي |
| ≤ 560 | عناوين أصغر وStack عمود واحد |

**القياس الفعلي:** 320/375/430 لكل المسارات → صفر overflow، صفر أهداف < 44، صفر نص < 9.5px، صفر صور مكسورة.

## 8. Motion

- Intro 2.4s + خروج.
- الحقل: مستمر، يتوقف مع Reduced Motion أو التبويب المخفي.
- الانتقالات: iris 0.36s + تبديل العالم.
- Hover 160–300ms.
- المبدأ: الحركة تخدم المعنى، والعمق عبر three.js/R3F + GLSL shaders + CSS transforms (بدون مكتبات 3D إضافية).
