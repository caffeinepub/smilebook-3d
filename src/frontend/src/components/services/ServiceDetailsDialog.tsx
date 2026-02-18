import { Clock, DollarSign, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { Service } from '../../backend';

interface ServiceDetailsDialogProps {
  service: Service | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBook: (service: Service) => void;
}

export default function ServiceDetailsDialog({ service, open, onOpenChange, onBook }: ServiceDetailsDialogProps) {
  if (!service) return null;

  const benefits = [
    'Professional care from certified dentists',
    'State-of-the-art equipment and technology',
    'Comfortable and relaxing environment',
    'Flexible scheduling options'
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="text-5xl mb-4">{service.icon}</div>
          <DialogTitle className="text-2xl">{service.name}</DialogTitle>
          <DialogDescription className="text-base">{service.description}</DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
              <DollarSign className="h-5 w-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Price</div>
                <div className="text-xl font-bold">${service.price.toString()}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Duration</div>
                <div className="text-xl font-bold">{service.durationMinutes.toString()} min</div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Benefits</h4>
            <ul className="space-y-2">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={() => onBook(service)} size="lg" className="w-full sm:w-auto">
            Book This Service
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
