import { lessonNumber, lessons, stageLessons, stages, type Lesson } from '../data/curriculum';
import { Stars } from '../components/Stars';
import { currentLesson, isUnlocked } from '../store/unlock';
import type { Progress } from '../store/progress';

interface Props {
  progress: Progress;
  onStart: (lessonId: string) => void;
  onGuide: () => void;
}

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <svg className={`ic ${className}`} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

function LessonRow({ lesson, progress, current, onStart }: { lesson: Lesson; progress: Progress; current: boolean; onStart: (id: string) => void }) {
  const p = progress.lessons[lesson.id];
  const open = isUnlocked(progress, lesson.id);
  const sub = p?.passed ? `Lulus, terbaik ${p.bestWpm} WPM` : current ? 'Sedang dipelajari' : 'Terkunci';
  const trailing = p?.passed ? <Stars value={p.stars} className="ic20" /> : current ? 'Berikutnya' : '';
  const icon = p?.passed ? 'check_circle-fill' : current ? 'play_arrow-fill' : 'lock';
  const body = (
    <>
      <Icon name={icon} />
      <span className="tx">
        <span>{lesson.title}</span>
        <small>{sub}</small>
      </span>
      <span className="tr">{trailing}</span>
    </>
  );
  if (!open) {
    return <div className="li two" aria-label={`${lesson.title}, terkunci`}>{body}</div>;
  }
  return (
    <button type="button" className={`li sl two${current ? ' current' : ''}`} onClick={() => onStart(lesson.id)}>
      {body}
    </button>
  );
}

/** Beranda: pelajaran saat ini dan daftar tahap. */
export function Home({ progress, onStart, onGuide }: Props) {
  const current = currentLesson(progress);
  const stage1 = stageLessons(1);
  const last = stage1[stage1.length - 1];

  return (
    <main className="page wide">
      <h1 className="t-hm emph">Beranda</h1>
      <div className="panes">
        <div className="col">
          <div className="hero-card hero-lesson">
            <svg data-shape="SoftBoom"></svg>
            {current ? (
              <>
                <div className="t-tm">Pelajaran {lessonNumber(current)} dari {stageLessons(current.stage).length}</div>
                <div className="lesson-name emph">{current.title}</div>
                <div className="t-bm">{stages.find((s) => s.id === current.stage)?.title}</div>
                <div className="row hero-action">
                  <button type="button" className="btn sl filled" autoFocus onClick={() => onStart(current.id)}>
                    <Icon name="play_arrow-fill" className="ic20" />
                    Lanjutkan pelajaran
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="t-tm">{lessons.length} dari {lessons.length} pelajaran lulus</div>
                <div className="lesson-name emph">Tahap 1 selesai</div>
                <div className="t-bm">Pelajaran tahap berikutnya belum tersedia. Kamu bisa mengulang ujian kapan saja.</div>
                <div className="row hero-action">
                  <button type="button" className="btn sl filled" autoFocus onClick={() => onStart(last.id)}>
                    <Icon name="replay" className="ic20" />
                    Ulangi ujian tahap 1
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="card out-c">
            <div className="t-tm emph">Belum hafal posisi jari?</div>
            <p className="t-bm muted">Lihat lagi posisi awal tangan dan jari untuk tiap tombol.</p>
            <div className="row">
              <button type="button" className="btn sl tonal" onClick={onGuide}>
                <Icon name="help" className="ic20" />
                Lihat panduan jari
              </button>
            </div>
          </div>
        </div>

        <div className="col">
          {stages.map((stage) => {
            const items = stageLessons(stage.id);
            return (
              <section key={stage.id} className="col stage" aria-labelledby={`stage-${stage.id}`}>
                <h2 className="t-ls emph" id={`stage-${stage.id}`}>{stage.title}</h2>
                {items.length > 0 ? (
                  <div className="list">
                    {items.map((l) => (
                      <LessonRow key={l.id} lesson={l} progress={progress} current={current?.id === l.id} onStart={onStart} />
                    ))}
                  </div>
                ) : (
                  <div className="list">
                    <div className="li two" aria-label={`${stage.title}, terkunci`}>
                      <Icon name="lock" />
                      <span className="tx">
                        <span>{stage.planned} pelajaran</span>
                        <small>Segera hadir</small>
                      </span>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
