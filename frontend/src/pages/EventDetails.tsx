import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockEvents } from '@/data/mockEvents';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Ticket, 
  Share2, 
  Heart,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);

  const event = mockEvents.find(e => e.id === id);

  if (!event) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
          <p className="text-muted-foreground mb-6">The event you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/">Browse Events</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const seatsPercentage = (event.availableSeats / event.totalSeats) * 100;
  const isLowSeats = seatsPercentage < 20;
  const isSoldOut = event.availableSeats === 0;

  const handleBookNow = () => {
    if (!isAuthenticated) {
      toast({
        title: 'Sign in required',
        description: 'Please sign in to book this event.',
      });
      navigate('/login', { state: { from: { pathname: `/event/${id}` } } });
      return;
    }
    navigate(`/booking/${id}`);
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link copied!',
        description: 'Event link copied to clipboard.',
      });
    }
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    toast({
      title: isSaved ? 'Removed from saved' : 'Saved!',
      description: isSaved ? 'Event removed from your saved list.' : 'Event saved to your list.',
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-video">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-background/90 text-foreground hover:bg-background">
                  {event.category}
                </Badge>
                {event.featured && (
                  <Badge className="gradient-accent text-accent-foreground border-0">
                    Featured
                  </Badge>
                )}
              </div>

              {/* Actions */}
              <div className="absolute top-4 right-4 flex gap-2">
                <Button
                  size="icon"
                  variant="secondary"
                  className="rounded-full bg-background/90 hover:bg-background"
                  onClick={handleShare}
                >
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="secondary"
                  className={`rounded-full ${isSaved ? 'bg-destructive text-destructive-foreground' : 'bg-background/90 hover:bg-background'}`}
                  onClick={handleSave}
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </div>

            {/* Event Info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{event.title}</h1>
              <p className="text-muted-foreground text-lg">by {event.organizerName}</p>
            </div>

            {/* Details Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Date</p>
                  <p className="text-muted-foreground">
                    {new Date(event.date).toLocaleDateString('en-US', { 
                      weekday: 'long',
                      month: 'long', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Time</p>
                  <p className="text-muted-foreground">{event.time}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl sm:col-span-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-muted-foreground">{event.venue}</p>
                  <p className="text-muted-foreground">{event.location}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold mb-4">About This Event</h2>
              <p className="text-muted-foreground leading-relaxed">{event.description}</p>
            </div>

            {/* What's Included */}
            <div>
              <h2 className="text-xl font-semibold mb-4">What's Included</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {['Entry to the event', 'Access to all sessions', 'Networking opportunities', 'Refreshments'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-card border border-border rounded-2xl p-6 shadow-lg">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-3xl font-bold">${event.price}</span>
                <span className="text-muted-foreground">per ticket</span>
              </div>

              {/* Seats Indicator */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-sm mb-2">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span className={isSoldOut ? 'text-destructive font-medium' : isLowSeats ? 'text-accent font-medium' : ''}>
                      {isSoldOut ? 'Sold Out' : `${event.availableSeats} seats available`}
                    </span>
                  </div>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 rounded-full ${
                      isSoldOut ? 'bg-destructive' : isLowSeats ? 'bg-accent' : 'bg-success'
                    }`}
                    style={{ width: `${seatsPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">
                  {event.totalSeats - event.availableSeats} of {event.totalSeats} tickets sold
                </p>
              </div>

              <Button 
                onClick={handleBookNow}
                variant={isSoldOut ? 'secondary' : 'gradient'}
                size="lg"
                className="w-full"
                disabled={isSoldOut}
              >
                <Ticket className="w-5 h-5" />
                {isSoldOut ? 'Sold Out' : 'Book Now'}
              </Button>

              {!isAuthenticated && !isSoldOut && (
                <p className="text-xs text-center text-muted-foreground mt-3">
                  You'll need to sign in to complete your booking
                </p>
              )}

              {/* Event Meta */}
              <div className="mt-6 pt-6 border-t border-border space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Organizer</span>
                  <span className="font-medium">{event.organizerName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium">{event.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
