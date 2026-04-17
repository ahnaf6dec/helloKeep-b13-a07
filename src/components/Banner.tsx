import { UserPlus } from 'lucide-react';
import type { Friend } from '../types';

interface BannerProps {
  friends: Friend[];
}

export const Banner = ({ friends }: BannerProps) => {
  const overdueCount = friends.filter(f => f.status === 'overdue').length;
  const almostDueCount = friends.filter(f => f.status === 'almost due').length;
  const onTrackCount = friends.filter(f => f.status === 'on-track').length;

  const summaryCards = [
    { label: 'Total Friends', value: friends.length.toString(), color: 'bg-primary', textColor: 'text-primary' },
    { label: 'Overdue', value: overdueCount.toString(), color: 'bg-error', textColor: 'text-error' },
    { label: 'Almost Due', value: almostDueCount.toString(), color: 'bg-warning', textColor: 'text-warning' },
    { label: 'On Track', value: onTrackCount.toString(), color: 'bg-success', textColor: 'text-success' },
  ];

  return (
    <div className="bg-gradient-to-br from-primary/10 to-primary-focus/10 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Title & Subtitle */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-base-content mb-3">Keep Your Friendships Alive</h1>
          <p className="text-lg text-base-content/70 mb-6">Never let a meaningful relationship drift. Track, manage, and strengthen your connections.</p>
          <button className="btn btn-primary gap-2">
            <UserPlus size={20} />
            Add a Friend
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryCards.map((card, index) => (
            <div key={index} className="card bg-white shadow-md hover:shadow-lg transition-shadow">
              <div className="card-body p-6">
                <div className={`w-12 h-12 rounded-lg ${card.color}/20 flex items-center justify-center mb-3`}>
                  <span className={`text-2xl font-bold ${card.textColor}`}>{card.value}</span>
                </div>
                <p className="text-base-content/70 font-medium">{card.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
