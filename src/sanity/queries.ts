import { client } from "./client";
import { fetchPrivateCourse } from "./private";

// ── Types ──

export interface SanityCategory {
  name: string;
  slug: string;
  color: string;
  influences: string[];
  courses: SanityCourse[];
}

export interface SanityCourse {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  description: string;
  tags: string[];
  color: string;
  category: string;
  categorySlug: string;
  influences: string[];
  /** Number of published lessons. 0 = "Bajo demanda" (made to order). */
  lessonCount: number;
  /** Per-course referents (populated by the generation pipeline). */
  celebrities?: SanityCelebrity[];
  /** Only some accounts can see it (sanity/private.ts): noindex, no catalog. */
  isPrivate?: boolean;
}

export interface SanityCelebrity {
  name: string;
  role?: string;
  knownFor?: string;
  whyRelevant?: string;
}

export interface SanityLesson {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  description: string;
  duration: string;
  free: boolean;
  section: string;
  order: number;
  intro: string;
  vocabulary: { term: string; definition: string; example: string }[];
  keyPhrases: { phrase: string; translation: string; context: string }[];
  exercise: {
    instruction: string;
    questions: { question: string; options: string[]; correct: number }[];
  };
  chapters?: SanityChapter[];
  chapterCount?: number;
  /** Course index: the lesson has a voice practice call. */
  hasPractice?: boolean;
  /** Public part of the voice practice (what the learner sees). */
  practice?: SanityPracticeBrief | null;
}

/** One line of a step's crib sheet: label, what to say (EN), meaning. Label and meaning go in the course's language. */
export interface SanityPracticeFact {
  label: string;
  en: string;
  es?: string | null;
}

/** Part of the learner's position: "Defiendes", "Puedes ofrecer"… In the course's language. */
export interface SanityPracticeStance {
  label: string;
  text: string;
}

export interface SanityPracticeBrief {
  key: string;
  title: string;
  brief: string;
  /** Scene illustration (Sanity CDN URL), optional. */
  image?: string | null;
  imageAlt?: string | null;
  mission: string;
  /** What to do in the call, in order: one per skill criterion. */
  steps: string[];
  /** Crib sheet of each step, same order as `steps`; [] = not written yet. */
  notes: { facts: SanityPracticeFact[] }[];
  /** What the learner defends, can give and can't; may be empty. */
  stance: SanityPracticeStance[];
  mustUse: string[];
  characterName: string;
  characterRole: string;
  /** Face-to-face scene (a ward, a meeting room), not a phone call. */
  inPerson?: boolean;
}

export interface SanityChapter {
  key: string;
  title: string;
  platform: "vimeo" | "youtube";
  url: string;
  durationSeconds: number | null;
  thumbnail: string | null;
  summary: string | null;
}

export interface SanityAuthor {
  name: string;
  role: string;
  bio: string;
}

export interface SanityBlogPostCard {
  slug: string;
  h1: string;
  excerpt: string;
  publishedAt: string | null;
  tags: string[];
  category: string | null;
  categoryColor: string | null;
  authorName: string | null;
  // Raw Sanity image object (or null); build the URL with urlForImage()
  featuredImage: unknown | null;
}

export interface SanityBlogPostFull extends SanityBlogPostCard {
  title: string;
  metaDescription: string;
  authorRole: string | null;
  // Portable Text blocks
  body: unknown[] | null;
}

// ── Queries ──

export async function getCategories(): Promise<SanityCategory[]> {
  return client.fetch(
    `*[_type == "category"] | order(order asc) {
      name,
      "slug": slug.current,
      color,
      "influences": coalesce(influences, []),
      "courses": *[_type == "course" && category._ref == ^._id && published == true] | order(title asc) {
        "slug": slug.current,
        title,
        h1,
        metaDescription,
        description,
        "tags": coalesce(tags, []),
        "color": ^.color,
        "category": ^.name,
        "categorySlug": ^.slug.current,
        "influences": ^.influences,
        "lessonCount": count(*[_type == "lesson" && course._ref == ^._id && published == true])
      }
    }`,
  );
}

export async function getCategoryBySlug(
  slug: string,
): Promise<SanityCategory | null> {
  return client.fetch(
    `*[_type == "category" && slug.current == $slug][0] {
      name,
      "slug": slug.current,
      color,
      "influences": coalesce(influences, []),
      "courses": *[_type == "course" && category._ref == ^._id && published == true] | order(title asc) {
        "slug": slug.current,
        title,
        h1,
        metaDescription,
        description,
        "tags": coalesce(tags, []),
        "color": ^.color,
        "category": ^.name,
        "categorySlug": ^.slug.current,
        "influences": ^.influences,
        "lessonCount": count(*[_type == "lesson" && course._ref == ^._id && published == true])
      }
    }`,
    { slug },
  );
}

export async function getAllCategorySlugs(): Promise<{ slug: string }[]> {
  return client.fetch(
    `*[_type == "category"] { "slug": slug.current }`,
  );
}

/**
 * Courses that don't show the names of their category as an influence: under
 * police content they would read as an endorsement.
 */
const INFLUENCES = `select(
    string::startsWith(slug.current, "ingles-para-fuerzas-seguridad") || string::startsWith(slug.current, "police-english-") => [],
    category->influences
  )`;

export async function getAllCourses(): Promise<SanityCourse[]> {
  return client.fetch(
    `*[_type == "course" && published == true] | order(title asc) {
      "slug": slug.current,
      title,
      h1,
      metaDescription,
      description,
      "tags": coalesce(tags, []),
      "color": category->color,
      "category": category->name,
      "categorySlug": category->slug.current,
      "influences": ${INFLUENCES},
      "lessonCount": count(*[_type == "lesson" && course._ref == ^._id && published == true])
    }`,
  );
}

const COURSE_PROJECTION = `{
  "slug": slug.current,
  title,
  h1,
  metaDescription,
  description,
  "tags": coalesce(tags, []),
  "color": category->color,
  "category": category->name,
  "categorySlug": category->slug.current,
  "influences": ${INFLUENCES},
  "celebrities": celebrities[]{ name, role, knownFor, whyRelevant },
  "lessonCount": count(*[_type == "lesson" && course._ref == ^._id && published == true]),
  "isPrivate": _id in path("private.**")
}`;

const LESSON_BASE_FIELDS = `
  "slug": slug.current,
  title,
  h1,
  metaDescription,
  description,
  duration,
  free,
  section,
  order,
  intro,
  "vocabulary": vocabulary[] { term, definition, example },
  "keyPhrases": keyPhrases[] { phrase, translation, context },
  "exercise": exercise {
    instruction,
    "questions": questions[] { question, options, correct }
  },`;

const LESSON_LIST_PROJECTION = `{${LESSON_BASE_FIELDS}
  "chapterCount": count(chapters),
  "hasPractice": practice.enabled == true
}`;

const LESSON_FULL_PROJECTION = `{${LESSON_BASE_FIELDS}
  "chapters": chapters[] {
    "key": _key,
    title,
    "platform": coalesce(platform, "vimeo"),
    url,
    durationSeconds,
    thumbnail,
    summary
  },
  "practice": select(practice.enabled == true => practice {
    key,
    title,
    brief,
    "image": image.asset->url,
    "imageAlt": image.alt,
    mission,
    "steps": coalesce(steps, []),
    "notes": coalesce(notes[] { "facts": coalesce(facts[] { label, en, es }, []) }, []),
    "stance": coalesce(stance[] { label, text }, []),
    "mustUse": coalesce(mustUse, []),
    characterName,
    characterRole,
    "inPerson": coalesce(inPerson, false)
  }, null)
}`;

/** Lessons of a private course (see sanity/private.ts). */
const PRIVATE_LESSONS = `_type == "lesson" && _id in path("private.**") && course._ref == $privateCourseId && published == true`;

/*
 * viewerEmail (course, lessons, lesson): only matters for private courses.
 * API routes pass the caller's email; pages leave it undefined and the
 * session is read only if the slug is private (sanity/private.ts).
 */

export async function getCourseBySlug(
  slug: string,
  viewerEmail?: string | null,
): Promise<SanityCourse | null> {
  const course = await client.fetch<SanityCourse | null>(
    `*[_type == "course" && slug.current == $slug && published == true][0] ${COURSE_PROJECTION}`,
    { slug },
  );
  if (course) return course;
  return fetchPrivateCourse<SanityCourse>(
    slug,
    viewerEmail,
    `*[_id == $privateCourseId && published == true][0] ${COURSE_PROJECTION}`,
    {},
  );
}

export async function getCourseLessons(
  courseSlug: string,
  viewerEmail?: string | null,
): Promise<SanityLesson[]> {
  const lessons = await client.fetch<SanityLesson[]>(
    `*[_type == "lesson" && course->slug.current == $courseSlug && published == true] | order(order asc) ${LESSON_LIST_PROJECTION}`,
    { courseSlug },
  );
  if (lessons.length > 0) return lessons;
  return (
    (await fetchPrivateCourse<SanityLesson[]>(
      courseSlug,
      viewerEmail,
      `*[${PRIVATE_LESSONS}] | order(order asc) ${LESSON_LIST_PROJECTION}`,
      {},
    )) ?? []
  );
}

export async function getLesson(
  courseSlug: string,
  lessonSlug: string,
  viewerEmail?: string | null,
): Promise<SanityLesson | null> {
  const lesson = await client.fetch<SanityLesson | null>(
    `*[_type == "lesson" && slug.current == $lessonSlug && course->slug.current == $courseSlug && published == true][0] ${LESSON_FULL_PROJECTION}`,
    { courseSlug, lessonSlug },
  );
  if (lesson) return lesson;
  return fetchPrivateCourse<SanityLesson>(
    courseSlug,
    viewerEmail,
    `*[${PRIVATE_LESSONS} && slug.current == $lessonSlug][0] ${LESSON_FULL_PROJECTION}`,
    { lessonSlug },
  );
}

/** Every public lesson with a voice practice, in the order of its course. */
export async function getPracticeLessons(): Promise<
  { courseSlug: string; course: string; slug: string; title: string; practiceTitle: string | null; free: boolean }[]
> {
  const lessons = await client.fetch<Awaited<ReturnType<typeof getPracticeLessons>>>(
    `*[_type == "lesson" && published == true && practice.enabled == true && course->published == true]
      | order(course->title asc, order asc) {
        "courseSlug": course->slug.current,
        "course": course->title,
        "slug": slug.current,
        "title": h1,
        "practiceTitle": practice.title,
        "free": free == true
      }`,
  );
  // Course titles are written for Google: "Curso de … | aprendoingles.online".
  return lessons.map((l) => ({ ...l, course: l.course.split(" | ")[0] }));
}

export async function getRelatedCourses(
  categorySlug: string,
  excludeSlug: string,
  limit = 3,
): Promise<SanityCourse[]> {
  return client.fetch(
    `*[_type == "course" && category->slug.current == $categorySlug && slug.current != $excludeSlug && published == true][0...$limit] {
      "slug": slug.current,
      title,
      h1,
      description,
      "tags": coalesce(tags, []),
      "color": category->color,
      "category": category->name,
      "lessonCount": count(*[_type == "lesson" && course._ref == ^._id && published == true])
    }`,
    { categorySlug, excludeSlug, limit: limit - 1 },
  );
}

export async function getAuthor(): Promise<SanityAuthor | null> {
  return client.fetch(
    `*[_type == "author"][0] { name, role, bio }`,
  );
}

/**
 * Server-side price lookup. Used to validate that a "free enrollment" is
 * actually for a free course — never trust the client on this.
 * Returns the price in euros (0 / null means free), or undefined if no such
 * published course exists.
 */
export async function getCoursePrice(slug: string): Promise<number | undefined> {
  const result = await client.fetch<{ price: number | null } | null>(
    `*[_type == "course" && slug.current == $slug && published == true][0] { price }`,
    { slug },
  );
  if (result === null) return undefined;
  return result.price ?? 0;
}

export async function getAllCourseSlugs(): Promise<{ slug: string }[]> {
  return client.fetch(
    `*[_type == "course" && published == true] { "slug": slug.current }`,
  );
}

export async function getAllLessonParams(): Promise<
  { slug: string; lessonSlug: string }[]
> {
  return client.fetch(
    `*[_type == "lesson" && published == true] {
      "slug": course->slug.current,
      "lessonSlug": slug.current
    }`,
  );
}

// ── Blog ──

const BLOG_CARD_PROJECTION = `{
  "slug": slug.current,
  h1,
  excerpt,
  publishedAt,
  "tags": coalesce(tags, []),
  "category": category->name,
  "categoryColor": category->color,
  "authorName": author->name,
  featuredImage
}`;

export async function getBlogPosts(): Promise<SanityBlogPostCard[]> {
  return client.fetch(
    `*[_type == "blogPost" && published == true] | order(publishedAt desc) ${BLOG_CARD_PROJECTION}`,
  );
}

export async function getLatestBlogPosts(
  limit = 3,
): Promise<SanityBlogPostCard[]> {
  return client.fetch(
    `*[_type == "blogPost" && published == true] | order(publishedAt desc)[0...$limit] ${BLOG_CARD_PROJECTION}`,
    { limit },
  );
}

export async function getBlogPost(
  slug: string,
): Promise<SanityBlogPostFull | null> {
  return client.fetch(
    `*[_type == "blogPost" && slug.current == $slug && published == true][0] {
      "slug": slug.current,
      title,
      h1,
      metaDescription,
      excerpt,
      publishedAt,
      "tags": coalesce(tags, []),
      "category": category->name,
      "categoryColor": category->color,
      "authorName": author->name,
      "authorRole": author->role,
      featuredImage,
      body
    }`,
    { slug },
  );
}

export async function getAllBlogSlugs(): Promise<{ slug: string }[]> {
  return client.fetch(
    `*[_type == "blogPost" && published == true] { "slug": slug.current }`,
  );
}

export async function getSitemapData(): Promise<
  { courseSlug: string; lessonSlugs: string[] }[]
> {
  return client.fetch(
    `*[_type == "course" && published == true] {
      "courseSlug": slug.current,
      "lessonSlugs": *[_type == "lesson" && course._ref == ^._id && published == true].slug.current
    }`,
  );
}
