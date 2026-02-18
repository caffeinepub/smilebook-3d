import { usePageMeta } from '../hooks/usePageMeta';
import ClinicStorySection from '../components/about/ClinicStorySection';
import DentistIntroSection from '../components/about/DentistIntroSection';
import About3DIllustration from '../components/about/About3DIllustration';
import CertificationsTimeline from '../components/about/CertificationsTimeline';

export default function AboutPage() {
  usePageMeta('About Us', 'Learn about SmileBook 3D - 15+ years of dental excellence with advanced 3D technology and patient-centered care');

  return (
    <>
      <ClinicStorySection />
      <DentistIntroSection />
      <About3DIllustration />
      <CertificationsTimeline />
    </>
  );
}
