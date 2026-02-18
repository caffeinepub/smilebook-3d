import type { Service } from '../backend';

export const defaultServices: Service[] = [
  {
    id: BigInt(0),
    name: 'Teeth Cleaning',
    description: 'Professional dental cleaning to remove plaque and tartar buildup, keeping your teeth healthy and bright.',
    price: BigInt(80),
    durationMinutes: BigInt(45),
    icon: '🦷'
  },
  {
    id: BigInt(1),
    name: 'Root Canal Treatment',
    description: 'Advanced endodontic treatment to save infected teeth and relieve pain with modern techniques.',
    price: BigInt(500),
    durationMinutes: BigInt(90),
    icon: '🔬'
  },
  {
    id: BigInt(2),
    name: 'Dental Implants',
    description: 'Permanent tooth replacement solution that looks and functions like natural teeth.',
    price: BigInt(2500),
    durationMinutes: BigInt(120),
    icon: '⚕️'
  },
  {
    id: BigInt(3),
    name: 'Braces & Aligners',
    description: 'Orthodontic solutions to straighten teeth and improve your smile with traditional braces or clear aligners.',
    price: BigInt(3500),
    durationMinutes: BigInt(60),
    icon: '😁'
  },
  {
    id: BigInt(4),
    name: 'Teeth Whitening',
    description: 'Professional whitening treatment for a brighter, more confident smile in just one visit.',
    price: BigInt(300),
    durationMinutes: BigInt(60),
    icon: '✨'
  },
  {
    id: BigInt(5),
    name: 'Kids Dentistry',
    description: 'Gentle, child-friendly dental care in a comfortable environment to build healthy habits early.',
    price: BigInt(60),
    durationMinutes: BigInt(30),
    icon: '👶'
  }
];
