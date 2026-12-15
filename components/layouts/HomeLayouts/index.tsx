import HeroSection from "./HeroSection";
import VisionSection from "./VisionSection";
import CollectionsSection from "./CollectionsSection";
import StoryChaptersSection from "./StoryChaptersSection";
import BrandsSection from "./BrandsSection";
import ServicesSection from "./ServicesSection";
import JournalSection from "./JournalSection";

export default function HomeLayout() {
  return (
    <>
      <HeroSection />
      <VisionSection />
      <CollectionsSection />
      <StoryChaptersSection />
      <BrandsSection />
      <ServicesSection />
      <JournalSection />
    </>
  );
}
