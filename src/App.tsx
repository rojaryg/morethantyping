import { useCallback, useEffect, useRef, useState } from 'react';
import { Home } from './screens/Home';
import { Intro } from './screens/Intro';
import { LessonScreen } from './screens/Lesson';
import { ResultScreen } from './screens/Result';
import { ProgressScreen } from './screens/Progress';
import { SettingsScreen } from './screens/Settings';
import { drillWords, findLesson, lessonNumber, lessonText, nextLesson } from './data/curriculum';
import { WORDS } from './data/words';
import { buildPractice } from './engine/practice';
import { isPassed, starsFor } from './engine/scoring';
import type { Result } from './engine/types';
import { formatAccuracy } from './format';
import { charLabel } from './keyboard/usLayout';
import {
  defaultProgress,
  loadProgress,
  recordLesson,
  recordPractice,
  saveProgress,
  type Progress,
  type ThemeSetting,
} from './store/progress';
import { learnedKeys } from './store/stats';
import { currentLesson, isUnlocked } from './store/unlock';
import { applyTheme } from './theme';

/** Kata dasar untuk latihan tombol bermasalah. */
const PRACTICE_POOL = [...new Set([...drillWords(), ...WORDS.filter((w) => /^[a-z]+$/.test(w))])];

type Route =
  | { name: 'home' }
  | { name: 'progress' }
  | { name: 'settings' }
  | { name: 'intro' }
  | { name: 'lesson'; id: string; run: number }
  | { name: 'practice'; key: string; text: string; run: number }
  | { name: 'result'; kind: 'lesson'; id: string; result: Result; passed: boolean }
  | { name: 'result'; kind: 'practice'; key: string; text: string; result: Result };

/** Layar dengan menu samping (rail). Latihan dan pengenalan memakai app bar sendiri. */
function Rail({ route, go }: { route: Route['name']; go: (r: Route) => void }) {
  const items = [
    { name: 'home' as const, label: 'Beranda', icon: 'home' },
    { name: 'progress' as const, label: 'Progres', icon: 'analytics' },
    { name: 'settings' as const, label: 'Pengaturan', icon: 'settings' },
  ];
  // Layar hasil adalah bagian dari alur Beranda.
  const active = route === 'result' ? 'home' : route;
  return (
    <nav className="appnav" aria-label="Utama">
      <div className="rail-brand t-tl emph" title="morethantyping" aria-hidden="true">mtt</div>
      {items.map((it) => (
        <button
          key={it.name}
          type="button"
          className="nav-i"
          aria-current={active === it.name ? 'page' : undefined}
          onClick={() => go({ name: it.name })}
        >
          <span className="ind">
            <svg className="ic off" aria-hidden="true"><use href={`#i-${it.icon}`} /></svg>
            <svg className="ic on" aria-hidden="true"><use href={`#i-${it.icon}-fill`} /></svg>
          </span>
          {it.label}
        </button>
      ))}
    </nav>
  );
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [route, setRoute] = useState<Route>({ name: 'home' });
  const firstSave = useRef(true);
  const warned = useRef(false);

  // Terapkan tema tersimpan, lalu simpan setiap perubahan progres (FR-5.1).
  useEffect(() => {
    applyTheme(progress.settings.theme);
  }, []);
  useEffect(() => {
    if (firstSave.current) {
      firstSave.current = false;
      return;
    }
    if (!saveProgress(progress) && !warned.current) {
      warned.current = true;
      window.M3E?.snackbar('Progres tidak bisa disimpan di browser ini.');
    }
  }, [progress]);

  const startLesson = useCallback(
    (id: string) => {
      if (!isUnlocked(progress, id)) return;
      setRoute(progress.introSeen ? { name: 'lesson', id, run: 0 } : { name: 'intro' });
    },
    [progress],
  );

  function startFromIntro() {
    setProgress((p) => ({ ...p, introSeen: true }));
    const target = currentLesson(progress);
    setRoute(target ? { name: 'lesson', id: target.id, run: 0 } : { name: 'home' });
  }

  function setTheme(theme: ThemeSetting) {
    setProgress((p) => ({ ...p, settings: { ...p.settings, theme } }));
    applyTheme(theme);
  }

  const finishLesson = useCallback((id: string, result: Result) => {
    const date = new Date();
    setProgress((p) => recordLesson(p, id, result, date));
    setRoute({ name: 'result', kind: 'lesson', id, result, passed: isPassed(result.accuracy) });
  }, []);

  const startPractice = useCallback(
    (key: string) => {
      const text = buildPractice(key, learnedKeys(progress), PRACTICE_POOL);
      if (!text) {
        window.M3E?.snackbar('Belum ada bahan latihan untuk tombol ini.');
        return;
      }
      setRoute({ name: 'practice', key, text, run: 0 });
    },
    [progress],
  );

  const finishPractice = useCallback((key: string, text: string, result: Result) => {
    const date = new Date();
    setProgress((p) => recordPractice(p, result, date));
    setRoute({ name: 'result', kind: 'practice', key, text, result });
  }, []);

  function resetAll() {
    setProgress(defaultProgress());
    applyTheme('system');
    window.M3E?.snackbar('Semua progres dihapus.');
  }

  let screen;
  let rail = true;
  switch (route.name) {
    case 'home':
      screen = <Home progress={progress} onStart={startLesson} onGuide={() => setRoute({ name: 'intro' })} />;
      break;
    case 'progress':
      screen = (
        <ProgressScreen
          progress={progress}
          onStartFirst={() => {
            const target = currentLesson(progress);
            if (target) startLesson(target.id);
          }}
          onPractice={startPractice}
        />
      );
      break;
    case 'settings':
      screen = <SettingsScreen settings={progress.settings} onTheme={setTheme} onReset={resetAll} />;
      break;
    case 'intro':
      rail = false;
      screen = <Intro onBack={() => setRoute({ name: 'home' })} onStart={startFromIntro} />;
      break;
    case 'lesson': {
      rail = false;
      const lesson = findLesson(route.id);
      screen = lesson ? (
        <LessonScreen
          key={`${route.id}-${route.run}`}
          title={`Pelajaran ${lessonNumber(lesson)}: ${lesson.title}`}
          text={lessonText(lesson)}
          onBack={() => setRoute({ name: 'home' })}
          onFinish={(result) => finishLesson(route.id, result)}
        />
      ) : null;
      break;
    }
    case 'practice': {
      rail = false;
      screen = (
        <LessonScreen
          key={`${route.key}-${route.run}`}
          title={`Latihan tombol ${charLabel(route.key)}`}
          text={route.text}
          onBack={() => setRoute({ name: 'progress' })}
          onFinish={(result) => finishPractice(route.key, route.text, result)}
        />
      );
      break;
    }
    case 'result': {
      if (route.kind === 'practice') {
        const { key, text } = route;
        screen = (
          <ResultScreen
            title={`Latihan tombol ${charLabel(key)} selesai`}
            subtitle="Hasil latihan ini masuk ke grafik progres."
            result={route.result}
            canContinue
            continueLabel="Selesai"
            onContinue={() => setRoute({ name: 'progress' })}
            onRetry={() => setRoute({ name: 'practice', key, text, run: Date.now() })}
          />
        );
        break;
      }
      const lesson = findLesson(route.id);
      const next = nextLesson(route.id);
      const n = lesson ? lessonNumber(lesson) : 0;
      screen = lesson ? (
        <ResultScreen
          title={route.passed ? `Pelajaran ${n} lulus` : `Pelajaran ${n} belum lulus`}
          subtitle={`Akurasimu ${formatAccuracy(route.result.accuracy)}%. Capai minimal 90% untuk lulus, kecepatan tidak dihitung.`}
          result={route.result}
          stars={route.passed ? starsFor(route.result.accuracy) : undefined}
          accuracyNote="Syarat lulus 90%"
          canContinue={route.passed}
          continueLabel={next ? 'Lanjut' : 'Ke Beranda'}
          onContinue={() => (next ? startLesson(next.id) : setRoute({ name: 'home' }))}
          onRetry={() => setRoute({ name: 'lesson', id: route.id, run: Date.now() })}
        />
      ) : null;
      break;
    }
  }

  return (
    <>
      <div className="app">
        {rail && <Rail route={route.name} go={setRoute} />}
        {screen}
      </div>
      <div className="too-small" role="alert">
        <h1 className="t-hs emph">Layar terlalu kecil</h1>
        <p className="t-bl">
          morethantyping memerlukan laptop dengan keyboard fisik dan layar selebar minimal 1024 piksel. Buka di laptop untuk mulai berlatih.
        </p>
      </div>
    </>
  );
}
