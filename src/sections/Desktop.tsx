import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Languages, Mail, User, Wrench } from 'lucide-react';
import { projects } from '../data/projects';
import { site } from '../data/site';
import type { Project } from '../data/types';
import { asset } from '../lib/assets';
import { useLang } from '../hooks/useLang';
import { Clock } from '../components/Clock';
import { SocialIcon } from '../components/SocialIcon';
import { Pending } from '../components/Pending';

type WinKind = 'project' | 'about' | 'work' | 'skills' | 'contact';

interface Win {
  id: string;
  kind: WinKind;
  slug?: string;
  title: string;
  x: number;
  y: number;
  z: number;
  max: boolean;
}

interface IconPos {
  x: number; // percent of desk width
  y: number; // percent of desk height
}

const ICON_START: IconPos[] = [
  { x: 10, y: 16 },
  { x: 76, y: 20 },
  { x: 16, y: 58 },
  { x: 70, y: 60 },
  { x: 44, y: 10 },
];

/** Positions of the engraved project marks carved into the wooden wall. */
const ENGRAVE_POS = [
  { left: '21%', top: '29%' },
  { left: '79%', top: '29%' },
  { left: '19%', top: '68%' },
  { left: '81%', top: '68%' },
  { left: '50%', top: '12%' },
];

/** Engraving spots on mid widths, pushed outward clear of the centered stack. */
const ENGRAVE_POS_MID = [
  { left: '16%', top: '25%' },
  { left: '84%', top: '25%' },
  { left: '17%', top: '66%' },
  { left: '83%', top: '66%' },
  { left: '50%', top: '12%' },
];

/** Engraving spots on short screens (landscape phones), clear of medal/name/desc. */
const ENGRAVE_POS_SHORT = [
  { left: '25%', top: '19%' },
  { left: '75%', top: '19%' },
  { left: '14%', top: '48%' },
  { left: '86%', top: '48%' },
  { left: '50%', top: '15%' },
];

/** Engraving spots on small screens, clear of the centered medal/name. */
const ENGRAVE_POS_MOBILE = [
  { left: '25%', top: '19%' },
  { left: '75%', top: '19%' },
  { left: '22%', top: '66%' },
  { left: '78%', top: '66%' },
  { left: '50%', top: '11%' },
];

/** Vertical plank tones of the carved-wood wallpaper (1440x940 viewBox). */
const PLANK_COLORS = ['#9a6231', '#8a5429', '#a56c38', '#92592c', '#9f6633', '#85502a', '#a06935', '#8e562a'];
const KNOTS: [number, number][] = [
  [262, 430],
  [1105, 690],
  [1330, 190],
];

/** Per-device icon arrangement: icons keep the spots the visitor left them in. */
const ICONS_KEY = 'fza3ha-desk-icons-v1';

function loadIcons(): IconPos[] {
  try {
    const raw = localStorage.getItem(ICONS_KEY);
    if (!raw) return ICON_START;
    const saved = JSON.parse(raw) as Record<string, { x?: unknown; y?: unknown }>;
    return projects.map((p, i) => {
      const s = saved[p.slug];
      const fallback = ICON_START[i] ?? { x: 10, y: 16 };
      const num = (v: unknown, fb: number) =>
        typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : fb;
      return { x: num(s?.x, fallback.x), y: num(s?.y, fallback.y) };
    });
  } catch {
    return ICON_START;
  }
}

export function Desktop() {
  const { lang, pick, t } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [wins, setWins] = useState<Win[]>([]);
  const [posSet, setPosSet] = useState<'desktop' | 'mid' | 'mobile' | 'short'>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.matchMedia('(max-height: 560px)').matches) return 'short';
    if (window.matchMedia('(max-width: 520px)').matches) return 'mobile';
    if (window.matchMedia('(max-width: 1150px)').matches) return 'mid';
    return 'desktop';
  });

  useEffect(() => {
    const wq = window.matchMedia('(max-width: 520px)');
    const mq = window.matchMedia('(max-width: 1150px)');
    const hq = window.matchMedia('(max-height: 560px)');
    const update = () => {
      if (hq.matches) setPosSet('short');
      else if (wq.matches) setPosSet('mobile');
      else if (mq.matches) setPosSet('mid');
      else setPosSet('desktop');
    };
    update();
    wq.addEventListener('change', update);
    mq.addEventListener('change', update);
    hq.addEventListener('change', update);
    return () => {
      wq.removeEventListener('change', update);
      mq.removeEventListener('change', update);
      hq.removeEventListener('change', update);
    };
  }, []);
  const [icons, setIcons] = useState<IconPos[]>(loadIcons);

  useEffect(() => {
    try {
      const record: Record<string, IconPos> = {};
      projects.forEach((p, i) => {
        if (icons[i]) record[p.slug] = icons[i];
      });
      localStorage.setItem(ICONS_KEY, JSON.stringify(record));
    } catch {
      /* storage unavailable (private mode) — arrangement just won't persist */
    }
  }, [icons]);
  const [selIcon, setSelIcon] = useState<string | null>(null);
  const zRef = useRef(10);
  const deskRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<
    | { type: 'icon'; slug: string; startX: number; startY: number; moved: boolean; orig: IconPos }
    | { type: 'win'; id: string; dx: number; dy: number }
    | null
  >(null);

  const ar = lang === 'ar';

  const openWin = useCallback((kind: WinKind, slug: string | undefined, title: string) => {
    const id = slug ? `project-${slug}` : kind;
    setWins((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        return prev.map((w) => (w.id === id ? { ...w, z: ++zRef.current } : w));
      }
      const off = (prev.length % 4) * 24;
      const width = Math.min(440, window.innerWidth - 20);
      const height = Math.min(560, window.innerHeight - 170);
      return [
        ...prev,
        {
          id,
          kind,
          slug,
          title,
          x: Math.max(10, (window.innerWidth - width) / 2 + off),
          y: Math.max(54, (window.innerHeight - height) / 2 - 20 + off),
          z: ++zRef.current,
          max: false,
        },
      ];
    });
  }, []);

  const closeWin = useCallback((id: string) => {
    setWins((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const focusWin = useCallback((id: string) => {
    setWins((prev) => prev.map((w) => (w.id === id ? { ...w, z: ++zRef.current } : w)));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setWins((prev) => {
        if (!prev.length) return prev;
        const top = [...prev].sort((a, b) => b.z - a.z)[0];
        return prev.filter((w) => w.id !== top.id);
      });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /* ---------- dragging (icons + window bars) ---------- */
  const onWinBarDown = (e: RPointerEvent, win: Win) => {
    if ((e.target as HTMLElement).closest('button')) return;
    focusWin(win.id);
    dragRef.current = { type: 'win', id: win.id, dx: e.clientX - win.x, dy: e.clientY - win.y };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* pointer already released — drag tracking still works via bubbling */
    }
  };

  const onIconDown = (e: RPointerEvent, slug: string, pos: IconPos) => {
    setSelIcon(slug);
    dragRef.current = { type: 'icon', slug, startX: e.clientX, startY: e.clientY, moved: false, orig: pos };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* pointer already released — drag tracking still works via bubbling */
    }
  };

  const onPointerMove = (e: RPointerEvent) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (drag.type === 'win') {
      const x = Math.max(0, Math.min(window.innerWidth - 60, e.clientX - drag.dx));
      const y = Math.max(44, Math.min(window.innerHeight - 60, e.clientY - drag.dy));
      setWins((prev) => prev.map((w) => (w.id === drag.id && !w.max ? { ...w, x, y } : w)));
      return;
    }
    const desk = deskRef.current;
    if (!desk) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.hypot(dx, dy) > 5) drag.moved = true;
    if (!drag.moved) return;
    const r = desk.getBoundingClientRect();
    setIcons((prev) =>
      projects.map((p, i) =>
        p.slug === drag.slug
          ? {
              x: Math.max(0, Math.min(100, drag.orig.x + (dx / r.width) * 100)),
              y: Math.max(0, Math.min(100, drag.orig.y + (dy / r.height) * 100)),
            }
          : prev[i],
      ),
    );
  };

  const onPointerUp = (slug?: string) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (drag?.type === 'icon' && !drag.moved && slug) {
      const p = projects.find((x) => x.slug === slug);
      if (p) openWin('project', p.slug, p.name);
    }
  };

  const toggleLang = () => {
    const path = location.pathname;
    const next =
      lang === 'ar'
        ? path === '/'
          ? '/en'
          : `/en${path}`
        : path === '/en'
          ? '/'
          : path.replace(/^\/en(?=\/|$)/, '') || '/';
    navigate(next + location.search + location.hash);
  };

  const bySlug = (slug?: string): Project | undefined => projects.find((p) => p.slug === slug);

  const renderBody = (win: Win) => {
    if (win.kind === 'project') {
      const p = bySlug(win.slug);
      if (!p) return null;
      const cs = p.caseStudy;
      const empty = !cs.goal.length && !cs.problem.length && !cs.solution.length && !cs.features.length;
      return (
        <div className="desk-win__body">
          <img className="desk-win__logo" src={asset(p.logo ?? p.image)} alt="" loading="lazy" />
          <h2 dir="ltr" className="desk-win__h2">{p.name}</h2>
          <p>{pick(p.summary)}</p>
          <dl className="desk-dl">
            <div>
              <dt>{ar ? 'السنة' : 'Year'}</dt>
              <dd dir="ltr">{p.year}</dd>
            </div>
            <div>
              <dt>{ar ? 'النوع' : 'Type'}</dt>
              <dd>{pick(p.kind)}</dd>
            </div>
            <div>
              <dt>{ar ? 'الحالة' : 'Status'}</dt>
              <dd>{p.status === 'live' ? (ar ? 'منشور' : 'Live') : p.status}</dd>
            </div>
          </dl>
          <img className="desk-shot" src={asset(p.image)} alt={pick(p.caseStudy.screenshots[0]?.alt ?? { ar: p.name, en: p.name })} loading="lazy" />
          {cs.features.length > 0 && (
            <>
              <h3 className="desk-h3">{ar ? 'المميزات' : 'Features'}</h3>
              <ul className="desk-list">
                {cs.features.map((f) => (
                  <li key={pick(f)}>{pick(f)}</li>
                ))}
              </ul>
            </>
          )}
          {empty && <Pending />}
          <div className="desk-links">
            {p.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                {pick(l.label)}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      );
    }
    if (win.kind === 'about') {
      return (
        <div className="desk-win__body">
          <h2 className="desk-win__h2">FZA3HA</h2>
          {site.bio[lang].map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
          <dl className="desk-dl">
            {site.facts.map((f) => (
              <div key={pick(f.label)}>
                <dt>{pick(f.label)}</dt>
                <dd>{pick(f.value)}</dd>
              </div>
            ))}
          </dl>
          <p className="desk-avail">{pick(site.availability)}</p>
        </div>
      );
    }
    if (win.kind === 'work') {
      return (
        <div className="desk-win__body">
          <h2 className="desk-win__h2">{ar ? 'أعمالي' : 'My work'}</h2>
          <div className="desk-rows">
            {projects.map((p) => (
              <button key={p.slug} type="button" onClick={() => openWin('project', p.slug, p.name)}>
                <span dir="ltr">{p.name}</span>
                <span>{pick(p.kind)}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }
    if (win.kind === 'skills') {
      return (
        <div className="desk-win__body">
          <h2 className="desk-win__h2">{ar ? 'مهاراتي' : 'Skills'}</h2>
          {site.skills.map((g) => (
            <div key={pick(g.group)} className="desk-skillgroup">
              <h3 className="desk-h3">{pick(g.group)}</h3>
              <ul className="desk-tags">
                {g.items.map((item) => (
                  <li key={item} dir="ltr">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    }
    return (
      <div className="desk-win__body">
        <h2 className="desk-win__h2">{ar ? 'تواصل معايا' : 'Get in touch'}</h2>
        <p>{pick(site.tagline)}</p>
        <div className="desk-rows">
          <a href={`mailto:${site.email}`}>
            <span>{ar ? 'الإيميل' : 'Email'}</span>
            <span dir="ltr">{site.email}</span>
          </a>
          <a href={site.telegram.url} target="_blank" rel="noreferrer">
            <span>Telegram</span>
            <span dir="ltr">{site.telegram.handle}</span>
          </a>
          {site.socials.map((s) => (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer">
              <span>{s.label}</span>
              <span dir="ltr">
                <SocialIcon name={s.icon} /> {s.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
              </span>
            </a>
          ))}
        </div>
        <p className="desk-avail">
          <Mail aria-hidden="true" /> {pick(site.availability)}
        </p>
      </div>
    );
  };

  return (
    <section className="desktop" aria-label={ar ? 'سطح مكتب البورتفوليو' : 'Portfolio desktop'}>
      <header className="desk-topbar">
        <span className="desk-brand">
          <img src={asset('/logo/emblem.webp')} alt="" width={30} height={30} />
          <b dir="ltr">FZA3HA</b>
        </span>
        <span className="desk-topbar__tag">
          <span className="desk-dot" aria-hidden="true" />
          {pick(site.availability)}
        </span>
        <Clock className="desk-clock" />
      </header>

      <div className="desk-fx" aria-hidden="true">
        <svg className="desk-bg" viewBox="0 0 1440 940" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="grain" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.035 0.0022" numOctaves={4} seed={8} />
              <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -1.25" />
              <feComponentTransfer result="a">
                <feFuncA type="table" tableValues="0 .1 .75 .1 .55 0 .65 0" />
              </feComponentTransfer>
              <feFlood floodColor="#3a1a06" />
              <feComposite in2="a" operator="in" />
            </filter>
            <filter id="fine" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.6 0.015" numOctaves={2} seed={3} />
              <feColorMatrix values="0 0 0 0 .2  0 0 0 0 .08  0 0 0 0 0  1.4 0 0 0 -.55" />
            </filter>
            <radialGradient id="light" cx=".5" cy=".4" r=".75">
              <stop offset="0" stopColor="#ffd9a0" stopOpacity=".28" />
              <stop offset=".55" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity=".55" />
            </radialGradient>
          </defs>
          <g>
            {PLANK_COLORS.map((c, i) => (
              <rect key={c} x={i * 180} width={180} height={940} fill={c} />
            ))}
          </g>
          <rect width="1440" height="940" filter="url(#grain)" opacity={0.75} />
          <rect width="1440" height="940" filter="url(#fine)" opacity={0.6} />
          <g>
            {PLANK_COLORS.map((_, i) => (
              <g key={i}>
                <rect x={i * 180} width={3} height={940} fill="#1e0d03" />
                <rect x={i * 180 + 3} width={2} height={940} fill="#ffd9a0" opacity={0.3} />
              </g>
            ))}
            {KNOTS.map(([x, y]) =>
              [22, 18, 14, 10, 6, 2].map((r) => (
                <ellipse
                  key={`${x}-${y}-${r}`}
                  cx={x}
                  cy={y}
                  rx={r * 0.6}
                  ry={r}
                  fill={r < 8 ? '#2a1205' : 'none'}
                  stroke="#3a1a06"
                  strokeWidth={1.5}
                  opacity={0.55}
                />
              )),
            )}
          </g>
          <rect width="1440" height="940" fill="url(#light)" />
        </svg>
        <svg width="0" height="0" style={{ position: 'absolute' }}>
          <filter id="carve" x="-10%" y="-20%" width="120%" height="140%" colorInterpolationFilters="sRGB">
            <feOffset in="SourceAlpha" dy="2.5" />
            <feGaussianBlur stdDeviation="1" result="o" />
            <feComposite in="SourceAlpha" in2="o" operator="out" result="edge" />
            <feFlood floodColor="#0d0401" floodOpacity={0.95} />
            <feComposite in2="edge" operator="in" result="shade" />
            <feOffset in="SourceAlpha" dy="2" result="d" />
            <feComposite in="d" in2="SourceAlpha" operator="out" result="lip" />
            <feFlood floodColor="#ffdca8" floodOpacity={0.85} />
            <feComposite in2="lip" operator="in" result="hl" />
            <feMerge>
              <feMergeNode in="hl" />
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="shade" />
            </feMerge>
          </filter>
        </svg>
        <div className="desk-center-mark">
          <div className="desk-medal">
            <img src={asset('/logo/emblem.png')} alt="" loading="lazy" />
          </div>
          <span className="carve" dir="ltr">FZA3HA</span>
        </div>
        {projects.map((p, i) => (
          <span
            className="desk-engrave"
            key={p.slug}
            style={
              {
                '--ex': (
                  posSet === 'short'
                    ? ENGRAVE_POS_SHORT
                    : posSet === 'mobile'
                      ? ENGRAVE_POS_MOBILE
                      : posSet === 'mid'
                        ? ENGRAVE_POS_MID
                        : ENGRAVE_POS
                )[i % ENGRAVE_POS.length].left,
                '--ey': (
                  posSet === 'short'
                    ? ENGRAVE_POS_SHORT
                    : posSet === 'mobile'
                      ? ENGRAVE_POS_MOBILE
                      : posSet === 'mid'
                        ? ENGRAVE_POS_MID
                        : ENGRAVE_POS
                )[i % ENGRAVE_POS.length].top,
              } as CSSProperties
            }
          >
            <b className="carve" dir="ltr">{p.engravedName ?? p.name}</b>
          </span>
        ))}
      </div>

      <div className="desk-hero" aria-hidden="true">
        <p className="carve desk-role">
          {pick(site.role)} · {pick(site.tagline)}
        </p>
      </div>

      <div className="desk-area" ref={deskRef} onPointerMove={onPointerMove} onPointerUp={() => onPointerUp()}>
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className={`desk-icon${selIcon === p.slug ? ' is-sel' : ''}`}
            style={{ left: `calc(${icons[i].x}% - 40px)`, top: `${icons[i].y}%` }}
            aria-label={p.name}
            onPointerDown={(e) => onIconDown(e, p.slug, icons[i])}
            onPointerUp={() => onPointerUp(p.slug)}
            onClick={(e) => {
              if (e.detail === 0) openWin('project', p.slug, p.name);
            }}
          >
            <i className="desk-icon__tile" aria-hidden="true">
              <img
                className={p.logo && p.logo !== p.image ? 'is-logo' : undefined}
                src={asset(p.logo ?? p.image)}
                alt=""
                loading="lazy"
                draggable={false}
              />
            </i>
            <span dir="ltr">{p.shortName ?? p.name}</span>
          </button>
        ))}

        {wins.map((win) => (
          <section
            key={win.id}
            className={`desk-win${win.max ? ' is-max' : ''}`}
            style={win.max ? { zIndex: win.z } : { left: win.x, top: win.y, zIndex: win.z }}
            role="dialog"
            aria-label={win.title}
            onPointerDown={() => focusWin(win.id)}
          >
            <div className="desk-win__bar" dir="ltr" onPointerDown={(e) => onWinBarDown(e, win)} onPointerMove={onPointerMove} onPointerUp={() => onPointerUp()}>
              <button
                type="button"
                className="desk-win__btn desk-win__btn--close"
                aria-label={ar ? 'إغلاق' : 'Close'}
                onClick={() => closeWin(win.id)}
              />
              <button
                type="button"
                className="desk-win__btn desk-win__btn--max"
                aria-label={ar ? 'تكبير' : 'Maximize'}
                onClick={() => setWins((prev) => prev.map((w) => (w.id === win.id ? { ...w, max: !w.max } : w)))}
              />
              <span className="desk-win__title" dir="auto">{win.title}</span>
            </div>
            {renderBody(win)}
          </section>
        ))}
      </div>

      <nav className="desk-dock" aria-label={ar ? 'شريط التنقل' : 'Dock'}>
        <button type="button" aria-label={ar ? 'عني' : 'About'} onClick={() => openWin('about', undefined, ar ? 'عني' : 'About')}>
          <User aria-hidden="true" />
        </button>
        <button type="button" aria-label={ar ? 'مهاراتي' : 'Skills'} onClick={() => openWin('skills', undefined, ar ? 'مهاراتي' : 'Skills')}>
          <Wrench aria-hidden="true" />
        </button>
        <a className="desk-dock__link" href={`mailto:${site.email}`} aria-label={`${ar ? 'الإيميل' : 'Email'}: ${site.email}`}>
          <Mail aria-hidden="true" />
        </a>
        <a
          className="desk-dock__link"
          href={site.telegram.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Telegram: ${site.telegram.handle}`}
        >
          <SocialIcon name="telegram" />
        </a>
        {site.socials.map((s) => (
          <a
            key={s.id}
            className="desk-dock__link"
            href={s.url}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
          >
            <SocialIcon name={s.icon} />
          </a>
        ))}
        <button
          type="button"
          onClick={toggleLang}
          aria-label={`${t('lang.switchLabel')} — ${t('lang.switch')}`}
        >
          <Languages aria-hidden="true" />
        </button>
      </nav>
    </section>
  );
}
