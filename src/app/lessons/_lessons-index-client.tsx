'use client';

import Link from 'next/link';
import {
  ArrowRightIcon,
  CheckIcon,
  TerminalIcon,
} from '@/components/ui/Icon';
import { InlineCode } from '@/components/InlineCode';
import { Pill, ProgressBar } from '@/components/ui/Pill';
import { useProgress } from '@/lib/progress-context';
import type { Difficulty, Lesson } from '@/lib/types';

const DIFFICULTY_ORDER: Difficulty[] = ['beginner', 'intermediate', 'advanced'];
const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export function LessonsIndexClient({ lessons }: { lessons: Lesson[] }) {
  const { completedSet, state, ready } = useProgress();

  const lessonsWithStatus = lessons.map((l) => ({
    ...l,
    completed: completedSet.has(l.id),
  }));

  const grouped = DIFFICULTY_ORDER.map((d) => ({
    difficulty: d,
    items: lessonsWithStatus.filter((l) => l.difficulty === d),
  })).filter((g) => g.items.length > 0);

  const completed = lessonsWithStatus.filter((l) => l.completed).length;
  const nextLesson = ready
    ? lessonsWithStatus.find((l) => !l.completed) ?? null
    : lessonsWithStatus[0] ?? null;
  const allDone = ready && lessons.length > 0 && completed === lessons.length;
  const quizAttempts = Object.keys(state.quiz).length;

  // Pre-hydration: show zero progress so the static HTML matches the
  // first client render and React doesn't warn about mismatches.
  const displayCompleted = ready ? completed : 0;
  const displayQuizCount = ready ? quizAttempts : 0;

  return (
    <div className="space-y-10">
      <header className="space-y-4">
        <Pill tone="accent">
          <TerminalIcon size={12} /> ~/lessons
        </Pill>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Lessons
        </h1>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-slate-400">
            Work through the chapters in order. Each lesson ends with a small
            challenge. Your progress is saved on this browser.
          </p>
          {nextLesson && (
            <Link
              href={`/lessons/${nextLesson.slug}`}
              className="lx-btn lx-btn-primary self-start sm:self-auto"
            >
              {ready && completed > 0 ? 'Continue' : 'Start'}: {nextLesson.title}
              <ArrowRightIcon size={14} />
            </Link>
          )}
          {allDone && (
            <Pill tone="success">
              <CheckIcon size={10} /> All lessons complete
            </Pill>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <ProgressBar
            value={displayCompleted}
            max={lessons.length}
            label="Overall progress"
          />
          <div className="text-sm text-slate-400 sm:text-right">
            <div className="font-mono text-base text-slate-200">
              {displayCompleted}
              <span className="text-slate-500"> / {lessons.length}</span>
            </div>
            <div className="text-xs text-slate-500">
              {displayQuizCount} quiz attempt
              {displayQuizCount === 1 ? '' : 's'}
            </div>
          </div>
        </div>
      </header>

      <div className="space-y-10">
        {grouped.map((group) => (
          <section key={group.difficulty} className="space-y-3">
            <div className="flex items-center gap-3">
              <Pill tone={group.difficulty}>
                {DIFFICULTY_LABELS[group.difficulty]}
              </Pill>
              <span className="text-xs text-slate-500">
                {group.items.filter((l) => l.completed).length}/
                {group.items.length} complete
              </span>
            </div>
            <ul className="space-y-3">
              {group.items.map((lesson) => (
                <LessonRow
                  key={lesson.id}
                  lesson={lesson}
                  upNext={ready && lesson.id === nextLesson?.id}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function LessonRow({
  lesson,
  upNext,
}: {
  lesson: Lesson & { completed: boolean };
  upNext: boolean;
}) {
  return (
    <li>
      <Link
        href={`/lessons/${lesson.slug}`}
        className={`lx-card lx-card-interactive group flex items-center gap-4 p-4 sm:p-5 ${
          upNext ? 'border-[var(--lx-accent)]/50' : ''
        }`}
        aria-label={`Open lesson: ${lesson.title}${lesson.completed ? ' (completed)' : ''}`}
      >
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-sm font-mono font-semibold transition ${
            lesson.completed
              ? 'border-[var(--lx-success)]/40 bg-[var(--lx-success)]/10 text-[var(--lx-success)]'
              : 'border-slate-800 bg-slate-900/80 text-slate-400 group-hover:border-[var(--lx-accent)]/40 group-hover:text-[var(--lx-accent)]'
          }`}
          aria-hidden
        >
          {lesson.completed ? <CheckIcon size={18} /> : lesson.order}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate font-semibold text-slate-100">
              {lesson.title}
            </h2>
            {lesson.completed && <Pill tone="success">Completed</Pill>}
            {upNext && <Pill tone="accent">Up next</Pill>}
          </div>
          <p className="mt-0.5 line-clamp-2 text-sm text-slate-400">
            <InlineCode text={lesson.description} />
          </p>
        </div>

        <ArrowRightIcon
          size={18}
          className="shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-[var(--lx-accent)]"
        />
      </Link>
    </li>
  );
}
