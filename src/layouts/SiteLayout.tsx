import { Outlet, useLocation } from 'react-router-dom';
import { Background } from '../components/Background';
import { Footer } from '../components/Footer';
import { Intro } from '../components/Intro';
import { Nav } from '../components/Nav';
import { useLang } from '../hooks/useLang';

export function SiteLayout() {
  const { t } = useLang();
  const { pathname } = useLocation();
  const isHome = pathname === '/' || pathname === '/en';

  /* The desktop homepage brings its own top bar, dock and wallpaper —
     the dark shell (intro overlay, nav, footer) would cover it. */
  if (isHome) {
    return (
      <>
        <a className="skip-link" href="#main">
          {t('a11y.skip')}
        </a>
        <main id="main">
          <Outlet />
        </main>
      </>
    );
  }

  return (
    <>
      <a className="skip-link" href="#main">
        {t('a11y.skip')}
      </a>
      <Background />
      <Intro />
      <Nav />
      <div className="page">
        <main id="main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
