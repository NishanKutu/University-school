import * as React from "react";
import HeroSection from "@/components/homeComponents/HeroSection";
import CampusOrbitSection from "@/components/homeComponents/CampusOrbitSection";
import OurCourseSection from "@/components/homeComponents/OurCourseSection";
import JoinUsSection from "@/components/homeComponents/JoinUsSection";
import UniverseBackground from "@/components/homeComponents/UniverseBackground";
import PartnerSection from "@/components/homeComponents/PartnerSection";
import ScholarshipSection from "@/components/homeComponents/ScholarshipSection";
import ScholarshipStoriesSection from "@/components/homeComponents/ScholarshipStoriesSection";
import NewsEventsSection from "@/components/homeComponents/NewsEventsSection";
import { fetchHomePageData } from "@/api/homePageApi";

export default function Home() {
  const [homeData, setHomeData] = React.useState(null);

  React.useEffect(() => {
    const controller = new AbortController();

    fetchHomePageData(controller.signal)
      .then((data) => {
        if (data) setHomeData(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.warn("Using local fallback Home data:", err.message);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <div>
      <HeroSection heroData={homeData?.heroData} />
      <CampusOrbitSection orbitData={homeData?.orbitData} />
      <OurCourseSection courseData={homeData?.courseData} />

      <UniverseBackground>
        <JoinUsSection joinUsData={homeData?.joinUsData} />
        <PartnerSection partnerData={homeData?.partnerData} />
        <ScholarshipSection scholarshipData={homeData?.scholarshipData} />
        <ScholarshipStoriesSection storiesData={homeData?.storiesData} />
        <NewsEventsSection newsEventsData={homeData?.newsEventsData} />
      </UniverseBackground>
    </div>
  );
}
