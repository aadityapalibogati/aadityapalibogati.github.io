import React from 'react';
import Hero from '../sections/Hero';
import Highlights from '../sections/Highlights';
import FeaturedRooms from '../sections/FeaturedRooms';
import DiningPreview from '../sections/DiningPreview';
import GalleryStrip from '../sections/GalleryStrip';
import OffersSection from '../sections/OffersSection';
import Founder from '../sections/Founder';
import ReviewsSection from '../sections/ReviewsSection';
import AreaGuideStrip from '../sections/AreaGuideStrip';
import CTABand from '../sections/CTABand';

export default function Home() {
  return (
    <main>
      <Hero />
      <Highlights />
      <FeaturedRooms />
      <DiningPreview />
      <GalleryStrip />
      <OffersSection />
      <Founder />
      <ReviewsSection />
      <AreaGuideStrip />
      <CTABand />
    </main>
  );
}
