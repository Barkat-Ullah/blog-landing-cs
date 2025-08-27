import Banner from "@/components/static/Home/Banner";
import BlogSection from "@/components/static/Home/BlogSection";
import CategorySection from "@/components/static/Home/Category";
import FeaturedAuthors from "@/components/static/Home/FeaturedAuthor";
import NewsletterSection from "@/components/static/Home/NewsLetter";

import StatsSection from "@/components/static/Home/Stats";
import TestimonialSlider from "@/components/static/Home/Testimonial";
import BNContainer from "@/components/ui/core/BNContainer";
import React from "react";

const HomePage = () => {
  return (
    <BNContainer>
      <Banner />
      <CategorySection />
      <BlogSection />
      <FeaturedAuthors />
      <StatsSection />
      <NewsletterSection />
      <TestimonialSlider />
    </BNContainer>
  );
};

export default HomePage;
