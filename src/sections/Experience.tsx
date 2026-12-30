import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, GripHorizontal, X } from 'lucide-react';
import { SocialIcon } from '../components/SocialIcon';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { useQuality } from '../hooks/useQuality';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { reducedMotion } from '../lib/motion';
import { hasWebGL } from '../lib/webgl';
import { projectPath } from '../lib/routes';
import {
  STATION_IDS,
  WORLD_THEMES,
  isProjectStation,
  neighbourStation,
  projectStations,
  type StationId,
} from '../lib/worlds';

type IrisPhase = 'idle' | 'closing' | 'opening';

/** The 3D layer is code-split so the shell stays light. */
const ApertureScene = lazy(() =>
  import('../three/ApertureScene').then((module) => ({ default: module.ApertureScene })),
);

/**
 * APERTURE experience: the persistent canvas, the world overlay, the station
 * index (the only project navigation) and the mobile bottom sheet.
 */
export function Experience() {
  const { lang, t, pick } = useLang();
  const quality = useQuality();
  const compact = useMediaQuery('(max-width: 900px)');
  const [station, setStation] = useState<StationId>('skyv');
  const [iris, setIris] = useState<IrisPhase>('idle');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetDrag, setSheetDrag] = useState(0);
  const reduced = reducedMotion();
  const webgl = hasWebGL();
  const timers = useRef<number[]>([]);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const sheetStart = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [apertureRadius, setApertureRadius] = useState<number | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const element = stageRef.current;
      if (!element) return;
      const scale = compact ? 0.62 : 1;
      setApertureRadius(Math.round(scale * 0.4 * element.clientHeight));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [compact]);

  const theme = WORLD_THEMES[station];
  const project = projectStations.find((entry) => entry.id === station)?.project;
  const stationName = useCallback(
    (id: StationId) => {
      const entry = projectStations.find((item) => item.id === id);
      if (entry) return entry.project.name;
      if (id === 'operator') return t('station.operator');
      return t('station.transmission');
    },
    [t],
  );

  useEffect(() => {
    return () => timers.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const goTo = useCallback(
    (id: StationId) => {
      if (id === station) {
        setSheetOpen(false);
        return;
      }
      if (iris !== 'idle') return;
      setSheetOpen(false);
      setIris('closing');
      timers.current.push(
        window.setTimeout(() => {
          setStation(id);
          setIris('opening');
        }, 340),
      );
      timers.current.push(
        window.setTimeout(() => {
          setIris('idle');
        }, 780),
      );
    },
    [station, iris],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const key = event.key;
      if (/^[1-6]$/.test(key)) {
        goTo(STATION_IDS[Number(key) - 1]);
      } else if (key === 'Escape') {
        setSheetOpen(false);
      } else if (key === 'ArrowRight' || key === 'ArrowLeft') {
        const rtl = document.documentElement.dir === 'rtl';
        const forward = (key === 'ArrowRight' && !rtl) || (key === 'ArrowLeft' && rtl);
        goTo(neighbourStation(station, forward ? 1 : -1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, station]);

  const onStagePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') return;
    drag.current = { x: event.clientX, y: event.clientY };
  };
  const onStagePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current = null;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy)) return;
    const rtl = document.documentElement.dir === 'rtl';
    const forward = rtl ? dx > 0 : dx < 0;
    goTo(neighbourStation(station, forward ? 1 : -1));
  };

  const onHandlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    sheetStart.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onHandlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (sheetStart.current === null) return;
    setSheetDrag(Math.max(0, event.clientY - sheetStart.current));
  };
  const onHandlePointerUp = () => {
    if (sheetDrag > 80) setSheetOpen(false);
    setSheetDrag(0);
    sheetStart.current = null;
  };

  const worldStyle = {
    '--world-accent': theme.accent,
    '--world-glow': theme.glow,
    '--world-surface': theme.surface,
  } as CSSProperties;

  return (
    <section
      className="experience"
      id="top"
      aria-labelledby="experience-title"
      style={worldStyle}
      data-station={station}
    >
      <h1 id="experience-title" className="sr-only">
        FZA3HA
      </h1>

      <div
        className="experience__stage"
        ref={stageRef}
        style={
          apertureRadius
            ? ({ '--aperture-r': `${apertureRadius}px` } as CSSProperties)
            : undefined
        }
        onPointerDown={onStagePointerDown}
        onPointerUp={onStagePointerUp}
      >
        {webgl ? (
          <Suspense
            fallback={
              <div className={`experience__poster experience__poster--${station}`} aria-hidden="true" />
            }
          >
            <ApertureScene
              station={station}
              accent={theme.accent}
              quality={quality}
              reduced={reduced}
              compact={compact}
            />
          </Suspense>
        ) : (
          <div className={`experience__poster experience__poster--${station}`} aria-hidden="true" />
        )}
        <div className="experience__vignette" aria-hidden="true" />
        <div className="experience__grain" aria-hidden="true" />
      </div>

      <ol className="station-index" aria-label={t('experience.index')}>
        {STATION_IDS.map((id) => (
          <li key={id}>
            <button
              type="button"
              className="station-index__btn"
              aria-pressed={station === id}
              onClick={() => goTo(id)}
            >
              <span className="station-index__no">{WORLD_THEMES[id].no}</span>
              <span className="station-index__name">{stationName(id)}</span>
            </button>
          </li>
        ))}
      </ol>

      <div
        className={`world-panel${sheetOpen ? ' world-panel--open' : ''}`}
        style={sheetDrag ? { transform: `translateY(${sheetDrag}px)` } : undefined}
        key={station}
      >
        <button
          type="button"
          className="world-panel__handle"
          aria-label={t('experience.close')}
          onPointerDown={onHandlePointerDown}
          onPointerMove={onHandlePointerMove}
          onPointerUp={onHandlePointerUp}
        >
          <GripHorizontal aria-hidden="true" />
        </button>

        <div className="world-panel__top mono">
          <span className="world-panel__no">{theme.no}</span>
          <span>{pick(theme.material)}</span>
          <span className="world-panel__line" aria-hidden="true" />
          <span className="world-panel__count">
            {theme.no} / 06
          </span>
        </div>

        <p className="world-panel__name" dir={/[\u0600-\u06FF]/.test(stationName(station)) ? 'rtl' : 'ltr'}>
          {stationName(station)}
        </p>

        <p className="world-panel__summary">
          {project
            ? project.summary[lang]
            : station === 'operator'
              ? site.bio[lang][0]
              : t('contact.lead')}
        </p>

        <div className="world-panel__tags">
          {project
            ? project.tags.map((tag) => <span key={tag}>{tag}</span>)
            : site.focus.map((item) => <span key={item}>{item}</span>)}
        </div>

        <div className="world-panel__actions">
          {project ? (
            <Link className="btn btn--primary" to={projectPath(lang, project.slug)}>
              {t('work.caseStudy')}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ) : station === 'operator' ? (
            <a className="btn btn--primary" href="#about">
              {t('experience.openProfile')}
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <a className="btn btn--primary" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          )}
          {station === 'transmission' && (
            <div className="world-panel__links">
              <a href={site.telegram.url} target="_blank" rel="noopener noreferrer" dir="ltr">
                {site.telegram.handle}
              </a>
              {site.socials.map((social) => (
                <a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={social.icon} />
                  {social.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          className="world-panel__close"
          onClick={() => setSheetOpen(false)}
          aria-label={t('experience.close')}
        >
          <X aria-hidden="true" />
        </button>
      </div>

      <div className="world-head">
        <span className="world-head__no mono" aria-hidden="true">
          {theme.no} / 06
        </span>
        <p className="world-head__name" dir={/[\u0600-\u06FF]/.test(stationName(station)) ? 'rtl' : 'ltr'}>
          {stationName(station)}
        </p>
        <span className="world-head__material mono">{pick(theme.material)}</span>
      </div>

      <div className="experience__controls">
        <button
          type="button"
          className="experience__arrow"
          onClick={() => goTo(neighbourStation(station, -1))}
          aria-label={t('project.prev')}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <span className="experience__hint mono">{t('experience.swipe')}</span>
        <button
          type="button"
          className="experience__arrow"
          onClick={() => goTo(neighbourStation(station, 1))}
          aria-label={t('project.next')}
        >
          <ArrowRight aria-hidden="true" />
        </button>
        <button
          type="button"
          className="experience__details"
          onClick={() => setSheetOpen(true)}
        >
          {t('experience.details')}
          <ArrowUpRight aria-hidden="true" />
        </button>
      </div>

      {iris !== 'idle' && <div className={`iris iris--${iris}`} aria-hidden="true" />}

      {isProjectStation(station) && project ? (
        <span className="experience__project-meta mono" aria-hidden="true">
          {pick(project.kind)} · {project.year}
        </span>
      ) : null}
    </section>
  );
}
