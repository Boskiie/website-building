import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
      </main>
    </>
  );
}
