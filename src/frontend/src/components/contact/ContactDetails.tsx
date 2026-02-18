import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { siteConfig } from '../../config/siteConfig';

export default function ContactDetails() {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <Phone className="h-5 w-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold mb-1">Phone</h3>
              <a href={`tel:${siteConfig.phone}`} className="text-muted-foreground hover:text-primary">
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <Mail className="h-5 w-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold mb-1">Email</h3>
              <a href={`mailto:${siteConfig.email}`} className="text-muted-foreground hover:text-primary">
                {siteConfig.email}
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <MapPin className="h-5 w-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold mb-1">Address</h3>
              <p className="text-muted-foreground">
                {siteConfig.address}<br />
                {siteConfig.city}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <Clock className="h-5 w-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold mb-1">Hours</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>{siteConfig.hours.weekdays}</p>
                <p>{siteConfig.hours.saturday}</p>
                <p>{siteConfig.hours.sunday}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
