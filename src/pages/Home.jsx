import HeroSection from "@/components/homeComponents/HeroSection";
import CampusOrbitSection from "@/components/homeComponents/CampusOrbitSection";
import OurCourseSection from "@/components/homeComponents/OurCourseSection";
import JoinUsSection from "@/components/homeComponents/JoinUsSection";
import UniverseBackground from "@/components/homeComponents/UniverseBackground"
import PartnerSection from "@/components/homeComponents/PartnerSection";
import ScholarshipSection from "@/components/homeComponents/ScholarshipSection";
import ScholarshipStoriesSection from "@/components/homeComponents/ScholarshipStoriesSection";
import NewsEventsSection from "@/components/homeComponents/NewsEventsSection";


export default function Home() {
  return (
    <div>
      <HeroSection />
      <CampusOrbitSection />
      <OurCourseSection />

      {/* Shared Multi-Orbit Universe Background for JoinUsSection and all future sections */}
      <UniverseBackground>
        <JoinUsSection />
        <PartnerSection/>
        <ScholarshipSection/>
        <ScholarshipStoriesSection/>
        <NewsEventsSection/>
        {/* Any new sections you add below (Partners, Stats, Testimonials, Footer) automatically share this orbital universe */}
      </UniverseBackground>
    </div>
  )
}