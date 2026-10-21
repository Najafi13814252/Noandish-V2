import BestCategories from "./_components/best-categories";
import Hero from "./_components/hero";
import SectionHeader from "./_components/section-header";
import { Suspense } from "react";
import PopularCourses from "./_components/popular-courses";
import QuestionAccordion from "./_components/question-accordion";
import Footer from "@/components/custom/footer";

export default function Home() {
  return (
    <div className="space-y-16 pb-10">
      <Hero />

      <SectionHeader title='محبوب'>
        <Suspense fallback={<p>Loading...</p>}>
          <PopularCourses />
        </Suspense>
      </SectionHeader>

      <BestCategories />

      <SectionHeader title='رایگان'>
        <Suspense fallback={<p>Loading...</p>}>
          <PopularCourses />
        </Suspense>
      </SectionHeader>

      <QuestionAccordion />

      <Footer />
    </div>
  );
}
