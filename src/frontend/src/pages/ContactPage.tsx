import { usePageMeta } from '../hooks/usePageMeta';
import ContactDetails from '../components/contact/ContactDetails';
import MapEmbed from '../components/contact/MapEmbed';
import ContactForm from '../components/contact/ContactForm';

export default function ContactPage() {
  usePageMeta('Contact Us', 'Get in touch with SmileBook 3D - Schedule an appointment or ask us a question');

  return (
    <div className="container py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl text-muted-foreground">
          We're here to help. Reach out to us anytime.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-12">
        <div>
          <ContactDetails />
        </div>
        <div>
          <ContactForm />
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Find Us</h2>
        <MapEmbed />
      </div>
    </div>
  );
}
