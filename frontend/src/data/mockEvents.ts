export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  venue: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
  category: string;
  image: string;
  organizerId: string;
  organizerName: string;
  status: 'pending' | 'approved' | 'rejected';
  featured: boolean;
}

export interface Booking {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userEmail: string;
  tickets: number;
  totalAmount: number;
  status: 'confirmed' | 'cancelled' | 'pending';
  bookedAt: string;
}

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Summit 2024',
    description: 'Join us for the biggest tech conference of the year featuring industry leaders, cutting-edge innovations, and networking opportunities. Learn about AI, blockchain, and the future of technology.',
    date: '2024-03-15',
    time: '09:00 AM',
    location: 'San Francisco, CA',
    venue: 'Moscone Center',
    price: 299,
    totalSeats: 500,
    availableSeats: 234,
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    organizerId: '2',
    organizerName: 'TechEvents Inc.',
    status: 'approved',
    featured: true,
  },
  {
    id: '2',
    title: 'Jazz Night Live',
    description: 'An evening of smooth jazz featuring world-renowned musicians. Enjoy fine dining, premium drinks, and unforgettable melodies under the stars.',
    date: '2024-03-20',
    time: '07:00 PM',
    location: 'New York, NY',
    venue: 'Blue Note Jazz Club',
    price: 75,
    totalSeats: 150,
    availableSeats: 42,
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80',
    organizerId: '2',
    organizerName: 'Jazz Collective',
    status: 'approved',
    featured: true,
  },
  {
    id: '3',
    title: 'Startup Pitch Competition',
    description: 'Watch innovative startups pitch their ideas to top investors. Network with entrepreneurs and discover the next big thing.',
    date: '2024-03-25',
    time: '02:00 PM',
    location: 'Austin, TX',
    venue: 'Capital Factory',
    price: 50,
    totalSeats: 200,
    availableSeats: 89,
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
    organizerId: '2',
    organizerName: 'Startup Hub',
    status: 'approved',
    featured: false,
  },
  {
    id: '4',
    title: 'Yoga & Wellness Retreat',
    description: 'A full-day wellness experience featuring yoga sessions, meditation workshops, healthy cuisine, and relaxation techniques.',
    date: '2024-04-01',
    time: '06:00 AM',
    location: 'Los Angeles, CA',
    venue: 'Zen Garden Resort',
    price: 120,
    totalSeats: 50,
    availableSeats: 18,
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    organizerId: '2',
    organizerName: 'Wellness First',
    status: 'approved',
    featured: false,
  },
  {
    id: '5',
    title: 'Food & Wine Festival',
    description: 'Taste exquisite dishes from renowned chefs paired with premium wines from around the world. A culinary journey awaits!',
    date: '2024-04-10',
    time: '12:00 PM',
    location: 'Napa Valley, CA',
    venue: 'Vineyard Estate',
    price: 175,
    totalSeats: 300,
    availableSeats: 156,
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    organizerId: '2',
    organizerName: 'Culinary Arts Society',
    status: 'approved',
    featured: true,
  },
  {
    id: '6',
    title: 'Art Gallery Opening',
    description: 'Exclusive preview of contemporary art pieces from emerging artists. Meet the artists and be among the first to view their work.',
    date: '2024-04-15',
    time: '06:00 PM',
    location: 'Chicago, IL',
    venue: 'Modern Art Museum',
    price: 35,
    totalSeats: 100,
    availableSeats: 67,
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&q=80',
    organizerId: '2',
    organizerName: 'Art Collective Chicago',
    status: 'pending',
    featured: false,
  },
];

export const mockBookings: Booking[] = [
  {
    id: '1',
    eventId: '1',
    userId: '1',
    userName: 'John User',
    userEmail: 'user@demo.com',
    tickets: 2,
    totalAmount: 598,
    status: 'confirmed',
    bookedAt: '2024-02-15T10:30:00Z',
  },
  {
    id: '2',
    eventId: '2',
    userId: '1',
    userName: 'John User',
    userEmail: 'user@demo.com',
    tickets: 1,
    totalAmount: 75,
    status: 'confirmed',
    bookedAt: '2024-02-18T14:20:00Z',
  },
];

export const categories = [
  'All',
  'Technology',
  'Music',
  'Business',
  'Health',
  'Food',
  'Art',
  'Sports',
  'Education',
];
