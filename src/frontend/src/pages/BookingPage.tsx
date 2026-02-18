import { useSearch } from '@tanstack/react-router';
import { usePageMeta } from '../hooks/usePageMeta';
import AppointmentForm from '../components/booking/AppointmentForm';

export default function BookingPage() {
  usePageMeta('Book Appointment', 'Schedule your dental appointment online - Quick and easy booking');

  // Read serviceId from URL search params if present
  const search = useSearch({ strict: false }) as { serviceId?: string };
  const preselectedServiceId = search?.serviceId;

  return (
    <div className="container py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Book Your Appointment</h1>
        <p className="text-xl text-muted-foreground">
          Choose your preferred date and time - we'll take care of the rest
        </p>
      </div>

      <AppointmentForm preselectedServiceId={preselectedServiceId} />
    </div>
  );
}
