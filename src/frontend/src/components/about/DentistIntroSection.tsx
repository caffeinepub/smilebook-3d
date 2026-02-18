import { Award, GraduationCap, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import FloatingWindow from '../effects/FloatingWindow';

export default function DentistIntroSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground">Experienced professionals dedicated to your smile</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <FloatingWindow intensity="subtle">
            <Card className="floating-window-shadow h-full">
              <CardHeader>
                <Award className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Certified Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Our dentists are board-certified with advanced training in modern dental techniques and 3D technology.
                </p>
              </CardContent>
            </Card>
          </FloatingWindow>

          <FloatingWindow intensity="subtle">
            <Card className="floating-window-shadow h-full">
              <CardHeader>
                <GraduationCap className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Continuous Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  We stay updated with the latest dental research and techniques through ongoing education and training.
                </p>
              </CardContent>
            </Card>
          </FloatingWindow>

          <FloatingWindow intensity="subtle">
            <Card className="floating-window-shadow h-full">
              <CardHeader>
                <Heart className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Patient-Centered Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Your comfort and satisfaction are our top priorities. We take time to understand your needs and concerns.
                </p>
              </CardContent>
            </Card>
          </FloatingWindow>
        </div>
      </div>
    </section>
  );
}
