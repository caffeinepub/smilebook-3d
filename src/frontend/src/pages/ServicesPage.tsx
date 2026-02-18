import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { usePageMeta } from '../hooks/usePageMeta';
import { useGetAllServices } from '../hooks/useQueries';
import { defaultServices } from '../data/defaultServices';
import ServiceCard from '../components/services/ServiceCard';
import ServiceDetailsDialog from '../components/services/ServiceDetailsDialog';
import type { Service } from '../backend';

export default function ServicesPage() {
  usePageMeta('Services', 'Comprehensive dental services including teeth cleaning, implants, braces, whitening, and more');

  const navigate = useNavigate();
  const { data: backendServices, isLoading } = useGetAllServices();
  const services = backendServices && backendServices.length > 0 ? backendServices : defaultServices;

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleViewDetails = (service: Service) => {
    setSelectedService(service);
    setIsDialogOpen(true);
  };

  const handleBook = (service: Service) => {
    navigate({ 
      to: '/book',
      search: { serviceId: service.id.toString() }
    });
  };

  return (
    <div className="container py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Dental Services</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Comprehensive dental care for the whole family with advanced 3D technology
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading services...</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.id.toString()}
              service={service}
              onViewDetails={handleViewDetails}
              onBook={handleBook}
            />
          ))}
        </div>
      )}

      <ServiceDetailsDialog
        service={selectedService}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onBook={handleBook}
      />
    </div>
  );
}
