import { useState } from 'react';
import { Phone, MessageCircle, Video, Filter } from 'lucide-react';
import { useTimeline } from '../context/TimelineContext';
import type { InteractionType } from '../types';

export const Timeline = () => {
  const { entries } = useTimeline();
  const [filter, setFilter] = useState<InteractionType | 'all'>('all');

  const filteredEntries = filter === 'all'
    ? entries
    : entries.filter(entry => entry.type === filter);

  const getTypeIcon = (type: InteractionType) => {
    switch (type) {
      case 'call':
        return <Phone size={20} className="text-primary" />;
      case 'text':
        return <MessageCircle size={20} className="text-info" />;
      case 'video':
        return <Video size={20} className="text-success" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type: InteractionType) => {
    switch (type) {
      case 'call':
        return 'bg-primary/10';
      case 'text':
        return 'bg-info/10';
      case 'video':
        return 'bg-success/10';
      default:
        return 'bg-base-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-50 to-base-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-base-content mb-2">Timeline</h1>
          <p className="text-base-content/70">View your interaction history with friends</p>
        </div>

        {/* Filter Section */}
        <div className="card bg-white shadow mb-8">
          <div className="card-body p-6">
            <div className="flex items-center gap-3 mb-4">
              <Filter size={20} className="text-primary" />
              <h3 className="font-bold text-base-content">Filter by Type</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {(['all', 'call', 'text', 'video'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`btn btn-sm ${
                    filter === type
                      ? 'btn-primary'
                      : 'btn-outline'
                  }`}
                >
                  {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline Entries */}
        <div className="space-y-4">
          {filteredEntries.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-base-content/70">
                {entries.length === 0
                  ? 'No interactions logged yet. Start by visiting a friend!'
                  : 'No interactions match the selected filter.'}
              </p>
            </div>
          ) : (
            filteredEntries.map((entry, index) => (
              <div key={entry.id} className="relative">
                {/* Timeline Line */}
                {index < filteredEntries.length - 1 && (
                  <div className="absolute left-7 top-16 w-0.5 h-12 bg-base-300"></div>
                )}

                {/* Timeline Entry */}
                <div className="card bg-white shadow hover:shadow-lg transition-shadow">
                  <div className="card-body p-6 flex flex-row items-start gap-4">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-14 h-14 rounded-full ${getTypeColor(entry.type)} flex items-center justify-center`}>
                      {getTypeIcon(entry.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-lg text-base-content">{entry.title}</h3>
                          <p className="text-sm text-base-content/70">
                            {entry.date}
                          </p>
                        </div>
                        <span className="badge badge-outline text-sm">
                          {entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
