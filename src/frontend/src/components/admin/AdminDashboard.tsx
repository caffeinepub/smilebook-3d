import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppointmentsManager from './AppointmentsManager';
import ServicesManager from './ServicesManager';
import TestimonialsManager from './TestimonialsManager';
import ContactInquiriesList from './ContactInquiriesList';

export default function AdminDashboard() {
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <Tabs defaultValue="appointments" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto">
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
          <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
        </TabsList>
        
        <TabsContent value="appointments">
          <AppointmentsManager />
        </TabsContent>
        
        <TabsContent value="services">
          <ServicesManager />
        </TabsContent>
        
        <TabsContent value="testimonials">
          <TestimonialsManager />
        </TabsContent>
        
        <TabsContent value="inquiries">
          <ContactInquiriesList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
