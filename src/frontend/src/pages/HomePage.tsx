import { usePageMeta } from '../hooks/usePageMeta';
import HeroSection from '../components/home/HeroSection';
import TrustBadges from '../components/home/TrustBadges';
import ServicesPreview from '../components/home/ServicesPreview';
import TestimonialsSlider from '../components/home/TestimonialsSlider';
import BeforeAfterGallery from '../components/conversion/BeforeAfterGallery';
import GoogleReviewsTestimonials from '../components/conversion/GoogleReviewsTestimonials';
import FAQSection from '../components/conversion/FAQSection';
import EmergencyBanner from '../components/conversion/EmergencyBanner';
import InsuranceLogos from '../components/conversion/InsuranceLogos';

export default function HomePage() {
  usePageMeta('Home', 'Book your perfect smile appointment in minutes with SmileBook 3D - Advanced dental care with cutting-edge 3D technology');

  return (
    <>
      <HeroSection />
      <TrustBadges />
      <ServicesPreview />
      <TestimonialsSlider />
      <BeforeAfterGallery />
      <GoogleReviewsTestimonials />
      <EmergencyBanner />
      <FAQSection />
      <InsuranceLogos />
    </>
  );
}
