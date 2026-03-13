import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowRight, Star } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import { categoryColors, categoryEmojis } from '../data/events';

const gradients = {
  tech:     'from-blue-600/20 via-cyan-500/10 to-transparent',
  cultural: 'from-pink-600/20 via-rose-500/10 to-transparent',
  research: 'from-green-600/20 via-emerald-500/10 to-transparent',
  sports:   'from-orange-600/20 via-amber-500/10 to-transparent',
  business: 'from-purple-600/20 via-violet-500/10 to-transparent',
  code:     'from-indigo-600/20 via-blue-500/10 to-transparent',
};

export default function EventCard({ event }) {
  const colors = categoryColors[event.category] || categoryColors.Technology;
  const emoji = categoryEmojis[event.category] || '🎯';
  const gradient = gradients[event.image] || gradients.tech;
  const fillPct = Math.round((event.attendees / event.maxAttendees) * 100);
  const eventDate = new Date(event.date);

  return (
    <div className="group relative glass-card rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl hover:shadow-brand-500/10 animate-fade-in">
      {/* Top gradient bar */}
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
        event.featured
          ? 'from-brand-500 to-accent-500'
          : 'from-gray-300 to-gray-200 dark:from-gray-700 dark:to-gray-600'
      }`} />

      {/* Card bg gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-60 pointer-events-none`} />

      {/* Featured badge */}
      {event.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-gradient-to-r from-brand-500 to-accent-500 text-white text-xs font-mono font-bold px-2.5 py-1 rounded-full shadow-lg shadow-brand-500/30">
          <Star size={10} fill="white" />
          Featured
        </div>
      )}

      <div className="relative p-5 pt-6">
        {/* Category tag */}
        <div className="flex items-center gap-2 mb-3">
          <span className={`tag ${colors.bg} ${colors.text} border ${colors.border}`}>
            {emoji} {event.category}
          </span>
        </div>

        {/* Event name */}
        <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white leading-tight mb-2 line-clamp-2 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors duration-200">
          {event.name}
        </h3>

        {/* Short description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 leading-relaxed">
          {event.shortDescription}
        </p>

        {/* Date & Venue */}
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <Calendar size={13} className="text-brand-500 flex-shrink-0" />
            <span>{eventDate.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <MapPin size={13} className="text-brand-500 flex-shrink-0" />
            <span className="line-clamp-1">{event.venue}</span>
          </div>
        </div>

        {/* Countdown */}
        <div className="mb-4">
          <CountdownTimer date={event.date} compact />
        </div>

        {/* Attendees progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
              <Users size={12} />
              <span>{event.attendees.toLocaleString()} / {event.maxAttendees.toLocaleString()}</span>
            </div>
            <span className={`text-xs font-mono font-bold ${fillPct > 80 ? 'text-brand-500' : 'text-gray-500 dark:text-gray-400'}`}>
              {fillPct}%
            </span>
          </div>
          <div className="h-1.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all duration-500"
              style={{ width: `${fillPct}%` }}
            />
          </div>
        </div>

        {/* CTA */}
        <Link
          to={`/event/${event.id}`}
          className="flex items-center justify-between w-full group/btn px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-500/10 to-accent-500/10 border border-brand-500/20 hover:from-brand-500 hover:to-accent-500 hover:border-transparent transition-all duration-300"
        >
          <span className="text-sm font-semibold font-body text-brand-500 group-hover/btn:text-white transition-colors duration-300">
            View Details
          </span>
          <ArrowRight
            size={16}
            className="text-brand-500 group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all duration-300"
          />
        </Link>
      </div>
    </div>
  );
}
