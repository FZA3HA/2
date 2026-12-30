import { Seo } from '../components/Seo';
import { Desktop } from '../sections/Desktop';
import { useLang } from '../hooks/useLang';

export function Home() {
  const { t } = useLang();

  return (
    <>
      <Seo title={t('meta.title')} description={t('meta.desc')} />
      <Desktop />
    </>
  );
}
