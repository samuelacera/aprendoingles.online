import type { SanityLesson } from "@/sanity/queries";
import { courseCopy } from "@/lib/course-copy";
import SpeakButton from "./SpeakButton";

/**
 * Everything the path teaches, in one place to look back at. It is also the
 * lesson's text for search engines: always in the static HTML.
 */
export default function LessonSheet({ lesson, courseSlug }: { lesson: SanityLesson; courseSlug: string }) {
  const t = courseCopy(courseSlug).lesson;
  return (
    <section aria-labelledby="chuleta">
      <h2 id="chuleta" className="font-display text-2xl font-semibold leading-tight sm:text-[28px]">
        {t.sheetTitle}
      </h2>

      {lesson.vocabulary?.length > 0 && (
        <>
          <h3 className="mt-6 font-display text-xl font-semibold">{t.vocabulary}</h3>
          <dl className="mt-1 divide-y divide-line lg:grid lg:grid-cols-2 lg:gap-x-10">
            {lesson.vocabulary.map((v, i) => (
              <div key={i} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <dt className="break-words text-lg font-semibold" lang="en">{v.term}</dt>
                    <dd className="text-foreground/80">{v.definition}</dd>
                  </div>
                  {v.term && <SpeakButton courseSlug={courseSlug} lessonSlug={lesson.slug} text={v.term} />}
                </div>
                {v.example && (
                  <dd className="mt-2 flex items-start justify-between gap-3">
                    <span className="text-[15px] text-foreground/60" lang="en">{v.example}</span>
                    <SpeakButton courseSlug={courseSlug} lessonSlug={lesson.slug} text={v.example} />
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </>
      )}

      {lesson.keyPhrases?.length > 0 && (
        <>
          <h3 className="mt-6 font-display text-xl font-semibold">{t.phrases}</h3>
          <dl className="mt-1 divide-y divide-line lg:grid lg:grid-cols-2 lg:gap-x-10">
            {lesson.keyPhrases.map((p, i) => (
              <div key={i} className="flex items-start justify-between gap-3 py-4">
                <div className="min-w-0">
                  <dt className="text-lg font-semibold leading-snug" lang="en">{p.phrase}</dt>
                  <dd className="mt-1 text-foreground/80">{p.translation}</dd>
                  {p.context && <dd className="mt-1 text-[15px] text-foreground/60">{p.context}</dd>}
                </div>
                {p.phrase && <SpeakButton courseSlug={courseSlug} lessonSlug={lesson.slug} text={p.phrase} />}
              </div>
            ))}
          </dl>
        </>
      )}
    </section>
  );
}
