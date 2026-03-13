import { useParams, Link, useNavigate } from 'react-router-dom';
import { events, categoryColors, categoryEmojis } from '../data/events';
import { Calendar, MapPin, User, Clock, ArrowLeft, Users, Mail, ExternalLink } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import RegistrationForm from './RegistrationForm';

const gradientBg = {
  tech:     'from-blue-600/30 via-cyan-600/20 to-brand-600/20',
  cultural: 'from-pink-600/30 via-rose-600/20 to-brand-600/20',
  research: 'from-green-600/30 via-emerald-600/20 to-cyan-600/20',
  sports:   'from-orange-600/30 via-amber-600/20 to-red-600/20',
  business: 'from-purple-600/30 via-violet-600/20 to-indigo-600/20',
  code:     'from-indigo-600/30 via-blue-600/20 to-cyan-600/20',
};

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-2">Event Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">This event doesn't exist or has been removed.</p>
        <Link to="/" className="btn-primary">Back to Events</Link>
      </div>
    );
  }

  const colors = categoryColors[event.category] || categoryColors.Technology;
  const emoji = categoryEmojis[event.category] || '🎯';
  const bg = gradientBg[event.image] || gradientBg.tech;
  const eventDate = new Date(event.date);
  const endDate = new Date(event.endDate);
  const fillPct = Math.round((event.attendees / event.maxAttendees) * 100);

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className={`relative min-h-[40vh] flex items-end bg-gradient-to-br ${bg} dark:opacity-90`}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-light dark:to-surface-dark" />

        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/5 dark:bg-white/3"
              style={{
                width: Math.random() * 100 + 40 + 'px',
                height: Math.random() * 100 + 40 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 pt-28 w-full">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-brand-500 transition-colors duration-200 mb-6 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Events
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={`tag ${colors.bg} ${colors.text} border ${colors.border}`}>
              {emoji} {event.category}
            </span>
            {event.featured && (
              <span className="tag bg-gradient-to-r from-brand-500 to-accent-500 text-white border-0">
                ⭐ Featured
              </span>
            )}
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 dark:text-white leading-tight max-w-4xl">
            {event.name}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Countdown */}
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs font-mono text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
                Event starts in
              </p>
              <CountdownTimer date={event.date} />
            </div>

            {/* Description */}
            <div className="glass-card rounded-2xl p-5">
              <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-3">
                About this Event
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {event.fullDescription}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {event.tags.map(tag => (
                  <span key={tag} className={`tag ${colors.bg} ${colors.text} border ${colors.border}`}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Event Info Grid */}
            <div className="glass-card rounded-2xl p-5">
              <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-4">
                Event Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoItem
                  icon={<Calendar size={18} className="text-brand-500" />}
                  label="Date"
                  value={eventDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                />
                <InfoItem
                  icon={<Clock size={18} className="text-brand-500" />}
                  label="Time"
                  value={`${eventDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} — ${endDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`}
                />
                <InfoItem
                  icon={<MapPin size={18} className="text-brand-500" />}
                  label="Venue"
                  value={event.venue}
                  span
                />
                <InfoItem
                  icon={<User size={18} className="text-brand-500" />}
                  label="Organizer"
                  value={event.organizer}
                />
                <InfoItem
                  icon={<Mail size={18} className="text-brand-500" />}
                  label="Contact"
                  value={event.organizerEmail}
                  link={`mailto:${event.organizerEmail}`}
                />
              </div>
            </div>

            {/* Capacity */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-brand-500" />
                  <h2 className="font-display font-bold text-base text-gray-900 dark:text-white">
                    Registrations
                  </h2>
                </div>
                <span className={`text-sm font-mono font-bold ${fillPct > 80 ? 'text-brand-500' : 'text-gray-500'}`}>
                  {fillPct}% filled
                </span>
              </div>
              <div className="h-2.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all duration-500"
                  style={{ width: `${fillPct}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                {event.attendees.toLocaleString()} registered · {(event.maxAttendees - event.attendees).toLocaleString()} spots remaining
              </p>
            </div>
          </div>

          {/* Right: Registration */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <RegistrationForm event={event} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value, link, span }) {
  return (
    <div className={`flex items-start gap-3 p-3 rounded-xl bg-white/40 dark:bg-white/3 ${span ? 'sm:col-span-2' : ''}`}>
      <div className="mt-0.5 flex-shrink-0">{icon}</div>
      <div>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-mono uppercase tracking-wider mb-0.5">{label}</p>
        {link ? (
          <a href={link} className="text-sm text-brand-500 hover:underline font-medium">{value}</a>
        ) : (
          <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">{value}</p>
        )}
      </div>
    </div>
  );
}
