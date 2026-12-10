import { lazy, Suspense, useId } from 'react';
import { COPY } from '../plusCopy';
import { plusStore } from '../plusStore';
import { PlusDialog } from './PlusDialog';

// The web version can lose this chunk (offline, or replaced by a new deploy).
// A failed load must stay inside this screen instead of blanking the app.
const Showcase = lazy(() => import('../guide/Showcase').catch(() => ({ default: ShowcaseUnavailable })));

function ShowcaseUnavailable() {
  return <p className="plus-help" role="status">紹介を読み込めませんでした。アプリを開き直してください。</p>;
}

export function PlusGuideScreen({ canGoBack }: { canGoBack: boolean }) {
  const headingId = useId();
  return (
    <PlusDialog titleId={headingId} title={COPY.guideTitle} screen="guide" canGoBack={canGoBack}
      onBack={() => plusStore.closeScreen()} onClose={() => plusStore.closeAll()}>
      <Suspense fallback={<p className="plus-help" role="status">紹介を読み込んでいます。</p>}>
        <Showcase embedded />
      </Suspense>
    </PlusDialog>
  );
}
