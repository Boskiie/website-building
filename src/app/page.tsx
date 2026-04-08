import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";
import ProductFeatures from "@/components/ProductFeatures";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
        <SectionDivider />
        <ProductFeatures />
      </main>
    </>
  );
}
