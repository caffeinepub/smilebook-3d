import { CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import FloatingWindow from '../effects/FloatingWindow';

export default function CertificationsTimeline() {
  const milestones = [
    { year: '2009', title: 'Clinic Founded', description: 'Started with a vision to revolutionize dental care' },
    { year: '2012', title: '3D Technology Integration', description: 'First clinic in the region to adopt 3D imaging' },
    { year: '2015', title: '5,000 Patients Milestone', description: 'Reached 5,000 happy patients served' },
    { year: '2018', title: 'Advanced Implant Center', description: 'Opened specialized implant treatment center' },
    { year: '2021', title: 'Digital Dentistry Leader', description: 'Recognized as regional leader in digital dentistry' },
    { year: '2024', title: '10,000+ Patients', description: 'Celebrating over 10,000 successful treatments' }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
          <p className="text-muted-foreground">Milestones in our commitment to excellence</p>
        </div>

        <div className="space-y-6">
          {milestones.map((milestone, index) => (
            <FloatingWindow key={index} intensity="subtle">
              <Card className="floating-window-shadow">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                        <h3 className="text-lg font-semibold">{milestone.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FloatingWindow>
          ))}
        </div>
      </div>
    </section>
  );
}
