import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useGetAllTestimonials } from '../../hooks/useQueries';
import { defaultTestimonials } from '../../data/defaultTestimonials';
import FloatingWindow from '../effects/FloatingWindow';

export default function GoogleReviewsTestimonials() {
  const { data: backendTestimonials } = useGetAllTestimonials();
  const testimonials = backendTestimonials && backendTestimonials.length > 0 
    ? backendTestimonials 
    : defaultTestimonials;

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Patient Reviews</h2>
          <p className="text-muted-foreground">Trusted by thousands of happy patients</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <FloatingWindow key={testimonial.id.toString()} intensity="subtle">
              <Card className="hover:shadow-lg transition-shadow floating-window-shadow h-full">
                <CardContent className="pt-6">
                  <div className="flex mb-3">
                    {Array.from({ length: Number(testimonial.rating) }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm mb-4 line-clamp-4">{testimonial.message}</p>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                </CardContent>
              </Card>
            </FloatingWindow>
          ))}
        </div>
      </div>
    </section>
  );
}
