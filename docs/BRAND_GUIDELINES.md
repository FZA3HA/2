# FZA3HA — Brand Guidelines

> الهوية البصرية v5.0: **APERTURE** — العلامة كفتحة عدسة على عوالم المشاريع.
> Dark-first دائمًا: أرضية أوبسيديان، نص طبشوري، إشارة جمرية واحدة، وكل عالم له مادته ودرجاته الداكنة.
> المصدر الفعلي للألوان والخطوط: `src/styles/tokens.css`.

## 1. الأساس

| العنصر | القيمة |
| --- | --- |
| Brand Name | FZA3HA |
| Professional Title | SOFTWARE ENGINEER (مهندس برمجيات) |
| Identity | **APERTURE** |
| Personality | Cinematic + Editorial + Technical |
| Atmosphere | Obsidian / chalk / one ember signal / material worlds |
| Typography | Fraunces + Amiri (display) · IBM Plex Sans Arabic (body) · IBM Plex Mono (technical) |

## 2. الفكرة

FZA3HA = "فزاعة" — علامة تقف في الحقل كإشارة. في APERTURE العلامة الدائرية أصبحت **فتحة عدسة**: حلقة مادية في فراغ سينمائي، وكل مشروع **عالم** يُرى من خلالها بمادة مختلفة (كروم سائل، بورسلين جراحي، حرير نحاسي، زجاج زمردي). الفهرس ست محطات: 01–04 المشاريع · 05 المشغّل · 06 الإرسال.

- التكوين: مساحات سلبية ضخمة، حلقة واحدة كمرساة، تباين مقاييس حاد (كابشن مونو صغير مقابل عنوان سيريف عملاق).
- المادة: كل عالم له خامته وضوءه وحركته، لكن نفس العلامة ونفس النظام الطباعي.
- الحركة: انتقالات «عدسة» (iris)، عمق وبارالاكس، وتفاعل مباشر مع المؤشر/اللمس.

## 3. اللوجو

- **المصدر الرسمي:** `public/logo/emblem.webp` + `public/logo/emblem-256.webp`.
- **قاعدة:** لا تتغيّر هوية اللوجو (لا إعادة رسم، لا قص، لا تدوير، لا إعادة تلوين، لا تمطيط).
- **العرض:** `object-fit: contain` دائمًا داخل فريم/مساحة حماية.
- **الاستخدام:** الـIntro، النافبار، الفوتر، 404، وOG image. في تجربة APERTURE الحلقة هي التعبير المكاني عن العلامة.

### Monogram & Favicon

- `public/favicon.svg` و`public/monogram.svg` — شكل المونوجرام الفضي محفوظ، والخلفية/الحلقات على توكنز الهوية.
- للفافيكون والـplaceholder فقط.

### Social Preview

- `public/og.jpg` — 1200×630 بهوية APERTURE.

## 4. الألوان

### الأساس (Dark-first)

| Token | القيمة | الاستخدام |
| --- | --- | --- |
| `--ink` / `--void` | `#060707` | خلفية الصفحة |
| `--ink-2` | `#0a0b0b` | أسطح |
| `--ink-3` | `#111413` | أسطح مرتفعة |
| `--ink-4` | `#1a1e1c` | حدود داخلية/عمق |
| `--paper` | `#040505` | خلفية الصور |
| `--chalk` | `#ece6d8` | النص الأساسي |
| `--chalk-soft` | `#cfc9ba` | نص ثانوي |
| `--muted` | `#a9a496` | فقرات |
| `--dim` | `#8a8579` | ليبلات صغيرة (AA) |
| `--faint` | `#6f6b60` | زخرفي كبير فقط |
| `--beacon` | `#ff4d2e` | الإشارة الجمرية: الأرقام، الأزرار، الحدود النشطة |
| `--beacon-hover` | `#ff6a4f` | hover |
| `--beacon-deep` | `#a32c18` | عمق |
| `--beacon-ink` | `#140a06` | نص فوق الإشارة |
| `--danger` | `#ff7a66` | أخطاء فقط |

### عوالم المشاريع (درجات داكنة متعددة)

| العالم | الأسطح | المادة |
| --- | --- | --- |
| skyV | `#0f1418` → `#141b20` | Deep Steel Blue · Liquid Chrome |
| ONE DENTAL LAB | `#16170f` → `#1d1e15` | Smoked Olive · Medical Porcelain |
| Wedding Invitation | `#171112` → `#1e1517` | Deep Burgundy · Copper Rose |
| FZA3HA Imsakiyah | `#0f1613` → `#141d19` | Midnight / Emerald Glass |
| Operator | `#0a0b0b` | فراغ هادئ |
| Transmission | `#0a0b0b` + جمرة | إشارة |

- كل الأسطح داكنة. ممنوع أي اتجاه فاتح.
- ممنوع بنفسجي/وردي AI-style، نيون مبالغ، أسود-ذهبي تقليدي، أو توهجات ضخمة.
- ممنوع HEX/RGBA ملوّن خارج `tokens.css` (مسموح `rgba(0,0,0,…)` للظلال و`#000` في masks).

## 5. الخطوط

| الدور | الخط |
| --- | --- |
| Latin Display | **Fraunces** (Variable Serif، 100–900) |
| Arabic Display | **Amiri** (عبر fallback في `--font-display`) |
| Body | **IBM Plex Sans Arabic** |
| Technical | **IBM Plex Mono** |

- `--font-display: 'Fraunces', 'Amiri', Georgia, 'Times New Roman', serif`
- `--font-body: 'IBM Plex Sans Arabic', system-ui, -apple-system, 'Segoe UI', sans-serif`
- `--font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Consolas, monospace`
- التوليفة اتاختارت بعد مقارنة بصرية فعلية (Fraunces/Amiri · Fraunces/Aref Ruqaa · Fraunces/Rakkas · Instrument Serif/Aref Ruqaa · Bodoni/Amiri).
- العربي بلا `letter-spacing`، واللاتيني الكبير بتتبع سالب.
- `--leading-display`: 1.36 للعربي · 1.02 للإنجليزي.

## 6. الأيقونات

- أيقونات البراند الرسمية من `react-icons/fa6` عبر `src/components/SocialIcon.tsx` (GitHub · Instagram · LinkedIn · X · YouTube · Telegram · WhatsApp · Envelope + `FaLink` fallback).
- Lucide للوظائف العامة فقط (أسهم، نسخ، إرسال، ساعة…).
- الزخرفي `aria-hidden="true"` + `focusable="false"`.

## 7. الحركة والعمق

- **Intro سينمائي:** حلقة ترتسم + الشعار + كلمة FZA3HA بتتفكك وتتركب + boot log + Skip/Enter، ≤ 2.5s (2.4s)، مرة/جلسة، يتخطى مع Reduced Motion.
- **حقل الإشارة:** شبكة 3D (أسطوانة دوارة) بإسقاط منظوري على Canvas، موجات، ومضات جمرية، تتبّع مؤشر، تتوقف مع Reduced Motion أو تبويب مخفي.
- **انتقال العدسة (iris):** طبقة بتقفل وتفتح بين العوالم.
- **الهيرو/البلاتة:** فريمات مستقيمة، tilt خفيف عند hover (ديسكتوب فقط).
- كل الحركات تحترم `prefers-reduced-motion` و`?motion=reduce`.

## 8. الأسطح والاتجاه

- زوايا شبه حادة (`--r-sm 3px` … `--r-xl 10px`) — الدوائر فقط `999px`.
- حدود 1px، بدون زجاج/blur.
- CSS منطقي RTL، العربي افتراضي والإنجليزي `/en`.
- أهداف اللمس ≥ 44×44px، والمنيو فول-سكرين مع Esc.
