import BestCategories from "./_components/best-categories";
import Hero from "./_components/hero";

export default function Home() {
  return (
    <div className="space-y-16 pb-20">
      <Hero />

      <BestCategories />
    </div>
  );
}
