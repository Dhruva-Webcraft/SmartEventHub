import { useState, useMemo } from 'react';
import EventList from '../components/EventList';
import SearchBar from '../components/SearchBar';
import { events } from '../data/events';
import { Filter } from 'lucide-react';

const categories = ['All', ...Array.from(new Set(events.map(e => e.category)))];

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');

  const filtered = useMemo(() => {
    let list = events.filter(e => {
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.shortDescription.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || e.category === activeCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'date') list = [...list].sort((a, b) => new Date(a.date) - new Date(b.date));
    if (sortBy === 'popularity') list = [...list].sort((a, b) => b.attendees - a.attendees);
    if (sortBy === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [search, activeCategory, sortBy]);

  return (
    <div className="page-enter min-h-screen pt-20">
      {/* Header */}
      <div className="relative overflow-hidden py-16 bg-gradient-to-br from-brand-500/5 via-transparent to-accent-500/5 dark:from-brand-900/20 dark:to-accent-900/20">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,45,170,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,170,1) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <span className="text-xs font-mono text-brand-500 uppercase tracking-widest">Semester 2025</span>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-gray-900 dark:text-white mt-2 mb-3">
            All Events
          </h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-sm">
            Browse and register for all upcoming campus events. Don't miss out!
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass-card rounded-2xl p-5 mb-8 space-y-4">
          <SearchBar value={search} onChange={setSearch} />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Category pills */}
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

            {/* Sort */}
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-gray-400" />
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="text-xs font-mono bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-3 py-1.5 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-400 cursor-pointer"
              >
                <option value="date">Sort: Date</option>
                <option value="popularity">Sort: Popular</option>
                <option value="name">Sort: Name</option>
              </select>
            </div>
          </div>

          <p className="text-xs font-mono text-gray-400 dark:text-gray-500">
            {filtered.length} event{filtered.length !== 1 ? 's' : ''} found
            {activeCategory !== 'All' && ` in ${activeCategory}`}
            {search && ` matching "${search}"`}
          </p>
        </div>

        <EventList events={filtered} searchQuery={search} />
      </div>
    </div>
  );
}
