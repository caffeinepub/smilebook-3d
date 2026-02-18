import { Shield, Award, Users, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import FloatingWindow from '../effects/FloatingWindow';

export default function TrustBadges() {
  const badges = [
    { icon: Shield, label: 'Certified Professionals', value: '100%' },
    { icon: Award, label: 'Years of Excellence', value: '15+' },
    { icon: Users, label: 'Happy Patients', value: '10,000+' },
    { icon: Clock, label: 'Average Rating', value: '4.9/5' }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <FloatingWindow key={index} intensity="subtle">
              <Card className="text-center floating-window-shadow">
                <CardContent className="pt-6">
                  <badge.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <div className="text-2xl font-bold mb-1">{badge.value}</div>
                  <div className="text-sm text-muted-foreground">{badge.label}</div>
                </CardContent>
              </Card>
            </FloatingWindow>
          ))}
        </div>
      </div>
    </section>
  );
}
