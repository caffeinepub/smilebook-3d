import type { Testimonial } from '../backend';

export const defaultTestimonials: Testimonial[] = [
  {
    id: BigInt(0),
    name: 'Sarah Johnson',
    message: 'The best dental experience I\'ve ever had! The staff is incredibly professional and the 3D technology made everything so easy to understand.',
    rating: BigInt(5)
  },
  {
    id: BigInt(1),
    name: 'Michael Chen',
    message: 'I was nervous about my root canal, but Dr. Smith made me feel comfortable throughout. Highly recommend!',
    rating: BigInt(5)
  },
  {
    id: BigInt(2),
    name: 'Emily Rodriguez',
    message: 'My kids actually look forward to their dental appointments now! The team is amazing with children.',
    rating: BigInt(5)
  },
  {
    id: BigInt(3),
    name: 'David Thompson',
    message: 'Got my teeth whitening done here and the results are incredible. Worth every penny!',
    rating: BigInt(5)
  }
];
