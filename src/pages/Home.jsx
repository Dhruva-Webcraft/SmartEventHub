import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Star, ArrowRight, TrendingUp, Users, Calendar } from 'lucide-react';
import EventList from '../components/EventList';
import SearchBar from '../components/SearchBar';
import { events } from '../data/events';

const stats = [
  { icon: <Calendar size={20} className="text-brand-500" />, label: 'Events This Semester', value: '6+' },
  { icon: <Users size={20} className="text-accent-500" />, label: 'Student Registrations', value: '4,200+' },
  { icon: <TrendingUp size={20} className="text-green-500" />, label: 'Departments Involved', value: '12' },
  { icon: <Star size={20} className="text-amber-500" />, label: 'Years Running', value: '15' },
];

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(events.map(e => e.category)))];

  const filtered = useMemo(() => {
    return events.filter(e => {
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || e.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950/5 via-surface-light to-accent-500/5 dark:from-brand-950 dark:via-surface-dark dark:to-accent-600/10" />

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-brand-500/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent-500/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-3xl" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,45,170,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,170,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-mono text-brand-500 mb-8 animate-fade-in border border-brand-500/20">
            <Zap size={14} className="animate-pulse" />
            <span>Semester 2025 Events are Live!</span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-gray-900 dark:text-white leading-[1.05] mb-6 animate-slide-up">
            Discover & Join
            <br />
            <span className="text-gradient">College Events</span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 animate-slide-up leading-relaxed" style={{ animationDelay: '100ms' }}>
            From hackathons to cultural fests, research symposiums to sports tournaments —
            find every exciting event happening on campus, register in seconds, and never miss out.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <a href="#events" className="btn-primary flex items-center gap-2 py-3 px-7 text-base">
              Browse Events
              <ArrowRight size={18} />
            </a>
            <Link to={`/event/${events[0].id}`} className="btn-secondary flex items-center gap-2 py-3 px-7 text-base">
              <Star size={18} />
              View Featured
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '400ms' }}>
            {stats.map(({ icon, label, value }) => (
              <div key={label} className="glass-card rounded-2xl p-4 text-center">
                <div className="flex items-center justify-center mb-2">{icon}</div>
                <div className="font-display font-black text-2xl text-gray-900 dark:text-white">{value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 animate-bounce">
          <div className="w-0.5 h-8 bg-gradient-to-b from-brand-500 to-transparent rounded-full" />
          <div className="text-xs font-mono text-gray-400">scroll</div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono text-brand-500 uppercase tracking-widest">Upcoming</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white mt-1">
              All Events
            </h2>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="text-brand-500 font-semibold">{filtered.length}</span> of {events.length} events
          </p>
        </div>

        {/* Search & Filter */}
        <div className="space-y-4 mb-8">
          <SearchBar value={search} onChange={setSearch} />

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-brand-500 text-white border-brand-500 shadow-lg shadow-brand-500/30'
                    : 'bg-transparent text-gray-500 dark:text-gray-400 border-gray-200 dark:border-white/10 hover:border-brand-400 hover:text-brand-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Event grid */}
        <EventList events={filtered} searchQuery={search} />
      </section>

      {/* About / CTA section */}
      <section id="about" className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-accent-500/10 dark:from-brand-900/30 dark:to-accent-900/30" />
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,45,170,0.8) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-mono text-brand-500 uppercase tracking-widest">About EventHub</span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-gray-900 dark:text-white mt-2 mb-6">
            Your Campus, <span className="text-gradient">Your Events</span>
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-2xl mx-auto">
            College Event Hub is the central platform for discovering, registering, and staying updated on all campus events.
            Built by students, for students — we make sure you never miss what matters.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#events" className="btn-primary py-3 px-8 text-base">
              Explore All Events
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-display font-bold text-gray-900 dark:text-white">
              Event<span className="text-gradient">Hub</span>
            </span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">
            © 2025 College Event Hub. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-400 dark:text-gray-500">
            <a href="#" className="hover:text-brand-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-brand-500 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
