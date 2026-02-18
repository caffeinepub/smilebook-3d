import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useGetAllTestimonials } from '../../hooks/useQueries';
import { defaultTestimonials } from '../../data/defaultTestimonials';
import FloatingWindow from '../effects/FloatingWindow';

export default function TestimonialsSlider() {
  const { data: backendTestimonials, isLoading } = useGetAllTestimonials();
  const testimonials = backendTestimonials && backendTestimonials.length > 0 
    ? backendTestimonials 
    : defaultTestimonials;

  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Patients Say</h2>
          <p className="text-muted-foreground">Real experiences from real people</p>
        </div>

        <Carousel className="max-w-5xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id.toString()} className="md:basis-1/2 lg:basis-1/3">
                <FloatingWindow intensity="subtle" className="h-full">
                  <Card className="h-full floating-window-shadow">
                    <CardContent className="pt-6">
                      <div className="flex mb-4">
                        {Array.from({ length: Number(testimonial.rating) }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-sm mb-4 line-clamp-4">{testimonial.message}</p>
                      <p className="font-semibold">{testimonial.name}</p>
                    </CardContent>
                  </Card>
                </FloatingWindow>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
