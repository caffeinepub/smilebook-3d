import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetAllServices } from '../../hooks/useQueries';
import { defaultServices } from '../../data/defaultServices';
import FloatingWindow from '../effects/FloatingWindow';

export default function ServicesPreview() {
  const navigate = useNavigate();
  const { data: backendServices } = useGetAllServices();
  const services = backendServices && backendServices.length > 0 ? backendServices : defaultServices;
  const previewServices = services.slice(0, 6);

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground">Comprehensive dental care for the whole family</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {previewServices.map((service) => (
            <FloatingWindow key={service.id.toString()} intensity="subtle">
              <Card className="hover:shadow-lg transition-shadow floating-window-shadow h-full">
                <CardHeader>
                  <div className="text-4xl mb-2">{service.icon}</div>
                  <CardTitle>{service.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">${service.price.toString()}</span>
                    <span className="text-sm text-muted-foreground">{service.durationMinutes.toString()} min</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => navigate({ to: '/services' })}
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </FloatingWindow>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" onClick={() => navigate({ to: '/services' })}>
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
