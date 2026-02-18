import { Card, CardContent } from '@/components/ui/card';
import FloatingWindow from '../effects/FloatingWindow';

export default function ClinicStorySection() {
  return (
    <section className="py-16">
      <div className="container max-w-4xl">
        <FloatingWindow intensity="medium">
          <Card className="floating-window-shadow">
            <CardContent className="pt-8">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  SmileBook 3D was founded with a simple mission: to make world-class dental care accessible, 
                  comfortable, and technology-driven. For over 15 years, we've been at the forefront of dental 
                  innovation, combining traditional expertise with cutting-edge 3D imaging and treatment planning.
                </p>
                <p>
                  Our clinic is built on the foundation of patient trust, clinical excellence, and continuous 
                  innovation. We believe that everyone deserves a healthy, beautiful smile, and we're committed 
                  to making that a reality through personalized care and advanced technology.
                </p>
                <p>
                  Today, we're proud to serve over 10,000 happy patients and continue to set new standards 
                  in dental care excellence.
                </p>
              </div>
            </CardContent>
          </Card>
        </FloatingWindow>
      </div>
    </section>
  );
}
