import { AlertCircle, Phone } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { siteConfig } from '../../config/siteConfig';
import FloatingWindow from '../effects/FloatingWindow';

export default function EmergencyBanner() {
  return (
    <section className="py-8 bg-destructive/10">
      <div className="container">
        <FloatingWindow intensity="medium" disableFloat>
          <Alert className="border-destructive/50 floating-window-shadow">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <AlertTitle className="text-lg font-bold">Dental Emergency?</AlertTitle>
            <AlertDescription className="mt-2">
              <p className="mb-4">
                If you're experiencing severe pain, trauma, or a dental emergency, contact us immediately. 
                We offer same-day emergency appointments.
              </p>
              <Button variant="destructive" asChild>
                <a href={`tel:${siteConfig.phone}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  Call Emergency Line
                </a>
              </Button>
            </AlertDescription>
          </Alert>
        </FloatingWindow>
      </div>
    </section>
  );
}
