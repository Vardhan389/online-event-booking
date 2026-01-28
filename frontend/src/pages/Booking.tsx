import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockEvents } from '@/data/mockEvents';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Minus, 
  Plus,
  ArrowLeft,
  CreditCard,
  CheckCircle2,
  Ticket,
  Loader2
} from 'lucide-react';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  const [ticketCount, setTicketCount] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const event = mockEvents.find(e => e.id === id);

  if (!isAuthenticated) {
    navigate('/login', { state: { from: { pathname: `/booking/${id}` } } });
    return null;
  }

  if (!event) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
          <Button asChild>
            <Link to="/">Browse Events</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const totalAmount = event.price * ticketCount;
  const maxTickets = Math.min(event.availableSeats, 10);

  const handleConfirmBooking = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newBookingId = `BK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setBookingId(newBookingId);
    setIsComplete(true);
    setIsLoading(false);
    
    toast({
      title: 'Booking Confirmed! 🎉',
      description: 'Your tickets have been booked successfully.',
    });
  };

  if (isComplete) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-lg mx-auto text-center animate-fade-up">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            
            <h1 className="text-3xl font-bold mb-4">Booking Confirmed!</h1>
            <p className="text-muted-foreground mb-8">
              Your tickets for {event.title} have been successfully booked.
            </p>

            <div className="bg-card border border-border rounded-2xl p-6 mb-8 text-left">
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-semibold">{event.title}</h3>
                  <p className="text-sm text-muted-foreground">{event.venue}</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booking ID</span>
                  <span className="font-mono font-medium">{bookingId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tickets</span>
                  <span className="font-medium">{ticketCount} ticket(s)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Amount</span>
                  <span className="font-semibold text-lg">${totalAmount}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="flex-1" asChild>
                <Link to="/">Browse More Events</Link>
              </Button>
              <Button variant="gradient" className="flex-1" asChild>
                <Link to="/my-bookings">View My Bookings</Link>
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Event
        </Button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Complete Your Booking</h1>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Booking Form */}
            <div className="md:col-span-3 space-y-6">
              {/* Event Summary */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex gap-4">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-24 h-24 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{event.title}</h3>
                    <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {event.venue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Attendee Info */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-semibold mb-4">Attendee Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={user?.name || ''} readOnly className="bg-secondary/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input value={user?.email || ''} readOnly className="bg-secondary/50" />
                  </div>
                </div>
              </div>

              {/* Ticket Selection */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-semibold mb-4">Select Tickets</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Standard Ticket</p>
                    <p className="text-sm text-muted-foreground">${event.price} per ticket</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                      disabled={ticketCount <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-12 text-center font-semibold text-lg">{ticketCount}</span>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setTicketCount(Math.min(maxTickets, ticketCount + 1))}
                      disabled={ticketCount >= maxTickets}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Maximum {maxTickets} tickets per order
                </p>
              </div>
            </div>

            {/* Order Summary */}
            <div className="md:col-span-2">
              <div className="sticky top-24 bg-card border border-border rounded-2xl p-5">
                <h3 className="font-semibold mb-4">Order Summary</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ticket Price</span>
                    <span>${event.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Quantity</span>
                    <span>× {ticketCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${totalAmount}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span className="text-success">Free</span>
                  </div>
                </div>

                <div className="border-t border-border mt-4 pt-4">
                  <div className="flex justify-between items-baseline">
                    <span className="font-medium">Total</span>
                    <span className="text-2xl font-bold">${totalAmount}</span>
                  </div>
                </div>

                <Button 
                  onClick={handleConfirmBooking}
                  variant="gradient"
                  size="lg"
                  className="w-full mt-6"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      Confirm Booking
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  By confirming, you agree to our terms and conditions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
