import { useNavigate } from '@tanstack/react-router';
import { Calendar, Phone } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { Suspense, lazy } from 'react';
import { siteConfig } from '../../config/siteConfig';

const HeroClinicScene = lazy(() => import('../three/HeroClinicScene'));

export default function HeroSection() {
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    navigate({ to: '/book' });
  };

  const handleCallNow = () => {
    window.location.href = `tel:${siteConfig.phone}`;
  };

  const handleWhatsApp = () => {
    // UI-only placeholder - no external WhatsApp integration
    alert('WhatsApp contact: ' + siteConfig.phone);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background 3D Scene */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="w-full h-full opacity-30">
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center">
              <img 
                src="/assets/generated/hero-clinic-3d.dim_1920x1080.png" 
                alt="Dental clinic" 
                className="w-full h-full object-cover"
              />
            </div>
          }>
            <HeroClinicScene />
          </Suspense>
        </div>
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Book Your Perfect Smile Appointment in Minutes
          </h1>
          <p className="text-xl text-muted-foreground">
            Experience world-class dental care with cutting-edge 3D technology and compassionate professionals
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" onClick={handleBookAppointment} className="w-full sm:w-auto">
              <Calendar className="mr-2 h-5 w-5" />
              Book Appointment
            </Button>
            <Button size="lg" variant="outline" onClick={handleCallNow} className="w-full sm:w-auto">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
            <Button size="lg" variant="outline" onClick={handleWhatsApp} className="w-full sm:w-auto">
              <SiWhatsapp className="mr-2 h-5 w-5" />
              WhatsApp Chat
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
