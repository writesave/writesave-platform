import {
  Hero,
  LatestArticles,
  PopularCalculator,
} from "@/components/home";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <PopularCalculator />
      <LatestArticles />
    </main>
  );
}
