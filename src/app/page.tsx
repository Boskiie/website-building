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
import PuttingTrack from "@/components/PuttingTrack";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StickyMobileBuy from "@/components/StickyMobileBuy";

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
        <SectionDivider />
        <PuttingTrack />
        <SectionDivider />
        <ComparisonTable />
        <SectionDivider />
        <FAQ />
        <FinalCTA />
      </main>
      <AccentBar />
      <Footer />
      <StickyMobileBuy />
    </>
  );
}
