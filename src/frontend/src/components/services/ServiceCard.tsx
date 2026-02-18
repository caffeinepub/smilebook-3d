import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Service } from '../../backend';
import FloatingWindow from '../effects/FloatingWindow';

interface ServiceCardProps {
  service: Service;
  onViewDetails: (service: Service) => void;
  onBook: (service: Service) => void;
}

export default function ServiceCard({ service, onViewDetails, onBook }: ServiceCardProps) {
  return (
    <FloatingWindow intensity="subtle" className="h-full">
      <Card className="h-full flex flex-col hover:shadow-lg transition-shadow floating-window-shadow">
        <CardHeader>
          <div className="text-5xl mb-3">{service.icon}</div>
          <CardTitle className="text-xl">{service.name}</CardTitle>
          <CardDescription className="line-clamp-2">{service.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Price:</span>
              <Badge variant="secondary" className="text-lg font-bold">
                ${service.price.toString()}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Duration:</span>
              <span className="text-sm font-medium">{service.durationMinutes.toString()} minutes</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={() => onViewDetails(service)}>
            Details
          </Button>
          <Button className="flex-1" onClick={() => onBook(service)}>
            Book Now
          </Button>
        </CardFooter>
      </Card>
    </FloatingWindow>
  );
}
