import { CardSliderProvider } from "@/context/card-slider-context";
import BestCategories from "./_components/best-categories";
import Hero from "./_components/hero";
import SectionHeader from "./_components/section-header";
import { Suspense } from "react";
import PopularCourses from "./_components/popular-courses";

export default function Home() {
  return (
    <div className="space-y-16 pb-20">
      <Hero />

      <CardSliderProvider>
        <SectionHeader title='محبوب'>
          <Suspense fallback={<p>Loading...</p>}>
            <PopularCourses />
          </Suspense>
        </SectionHeader>
      </CardSliderProvider>

      <BestCategories />
    </div>
  );
}
