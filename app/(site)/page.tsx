import {
    Hero,
    FeaturedPost,
    LatestPosts,
    PopularPosts,
    CategorySection,
    SiteIntro,
  } from "@/components/home";
  
  export default function HomePage() {
    return (
      <main>
        <Hero />
  
        <FeaturedPost />
  
        <LatestPosts />
  
        <PopularPosts />
  
        <CategorySection />
  
        <SiteIntro />
      </main>
    );
  }