import EventCard from './EventCard';
import { SearchX, Calendar } from 'lucide-react';

export default function EventList({ events, searchQuery }) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-brand-500/10 flex items-center justify-center mb-4">
          {searchQuery ? <SearchX size={32} className="text-brand-400" /> : <Calendar size={32} className="text-brand-400" />}
        </div>
        <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-2">
          {searchQuery ? 'No events found' : 'No upcoming events'}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
          {searchQuery
            ? `We couldn't find any events matching "${searchQuery}". Try a different search term.`
            : 'Check back later for upcoming events!'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {events.map((event, i) => (
        <div
          key={event.id}
          style={{ animationDelay: `${i * 80}ms` }}
          className="animate-slide-up"
        >
          <EventCard event={event} />
        </div>
      ))}
    </div>
  );
}
