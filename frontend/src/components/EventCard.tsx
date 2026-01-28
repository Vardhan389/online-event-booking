import { Link } from 'react-router-dom';
import { Event } from '@/data/mockEvents';
import { Calendar, MapPin, Users, Ticket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const seatsPercentage = (event.availableSeats / event.totalSeats) * 100;
  const isLowSeats = seatsPercentage < 20;
  const isSoldOut = event.availableSeats === 0;

  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm card-hover">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        
        {/* Category Badge */}
        <Badge className="absolute top-4 left-4 bg-background/90 text-foreground hover:bg-background">
          {event.category}
        </Badge>
        
        {/* Featured Badge */}
        {event.featured && (
          <Badge className="absolute top-4 right-4 gradient-accent text-accent-foreground border-0">
            Featured
          </Badge>
        )}
        
        {/* Price */}
        <div className="absolute bottom-4 right-4 bg-background rounded-lg px-3 py-1.5 font-semibold text-lg shadow-lg">
          ${event.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold line-clamp-1 group-hover:text-primary transition-colors">
          {event.title}
        </h3>
        
        <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
          {event.description}
        </p>

        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{new Date(event.date).toLocaleDateString('en-US', { 
              weekday: 'short',
              month: 'short', 
              day: 'numeric',
              year: 'numeric'
            })} • {event.time}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="line-clamp-1">{event.venue}, {event.location}</span>
          </div>
        </div>

        {/* Seats Indicator */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm mb-1.5">
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              <span className={isSoldOut ? 'text-destructive font-medium' : isLowSeats ? 'text-accent font-medium' : ''}>
                {isSoldOut ? 'Sold Out' : `${event.availableSeats} seats left`}
              </span>
            </div>
            <span className="text-muted-foreground">{event.totalSeats} total</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 rounded-full ${
                isSoldOut ? 'bg-destructive' : isLowSeats ? 'bg-accent' : 'bg-primary'
              }`}
              style={{ width: `${100 - seatsPercentage}%` }}
            />
          </div>
        </div>

        {/* Action */}
        <div className="mt-5">
          <Button 
            asChild 
            className="w-full"
            variant={isSoldOut ? 'secondary' : 'gradient'}
            disabled={isSoldOut}
          >
            <Link to={`/event/${event.id}`}>
              <Ticket className="w-4 h-4" />
              {isSoldOut ? 'Sold Out' : 'View Details'}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
