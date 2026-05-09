import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import WhatWeDo from "@/components/WhatWeDo";
import Industries from "@/components/Industries";
import Problems from "@/components/Problems";
import Methodology from "@/components/Methodology";
import FeaturedCaseStudies from "@/components/FeaturedCaseStudies";
import EventGTMFeature from "@/components/EventGTMFeature";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <WhatWeDo />
      <Industries />
      <Problems />
      <Methodology />
      <FeaturedCaseStudies />
      <EventGTMFeature />
      <CTA />
    </>
  );
}
