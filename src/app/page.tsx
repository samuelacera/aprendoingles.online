import type { Metadata } from "next";
import LevelCourses from "@/components/LevelCourses";
import { getCategories } from "@/sanity/queries";
import Hero from "@/components/Hero";
import TestNivel from "@/components/TestNivel";
import Awards from "@/components/Awards";
import WhyUs from "@/components/WhyUs";
import Courses from "@/components/Courses";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "aprendoingles.online",
      url: "https://aprendoingles.online",
      description:
        "Cursos de inglés especializados por sector profesional para hispanohablantes.",
      inLanguage: "es",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://aprendoingles.online/cursos?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      name: "aprendoingles.online",
      url: "https://aprendoingles.online",
      description:
        "Plataforma de aprendizaje de inglés profesional especializado por sector.",
    },
  ],
};

export default async function Home() {
  const categories = await getCategories();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Awards />
      <Courses />
      <LevelCourses level="B1" hint="Te defiendes, pero en una reunión te atascas. Con estos puedes empezar hoy: explicaciones en español y frases que usarás en el trabajo." categories={categories} />
      <WhyUs />
      <TestNivel />
      <Blog />
      <FAQ />
      <CTA />
    </>
  );
}
