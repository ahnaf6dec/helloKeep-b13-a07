import { Link } from 'react-router-dom';
import type { Friend } from '../types';

interface FriendCardProps {
  friend: Friend;
}

export const FriendCard = ({ friend }: FriendCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue':
        return 'bg-error text-white';
      case 'almost due':
        return 'bg-warning text-base-100';
      case 'on-track':
        return 'bg-success text-white';
      default:
        return 'bg-gray-400 text-white';
    }
  };

  const getStatusLabel = (status: string) => {
    if (status === 'almost due') return 'Almost Due';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <Link to={`/friend/${friend.id}`}>
      <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
        {/* Friend Image */}
        <figure className="px-4 pt-4 h-48 overflow-hidden rounded-t-2xl">
          <img
            src={friend.picture}
            alt={friend.name}
            className="w-full h-full object-cover rounded-lg hover:scale-110 transition-transform duration-300"
          />
        </figure>

        {/* Card Content */}
        <div className="card-body p-4 flex flex-col gap-3">
          {/* Name & Status */}
          <div className="flex justify-between items-start gap-2">
            <div className="flex-1">
              <h3 className="card-title text-lg">{friend.name}</h3>
              <p className="text-sm text-base-content/70">
                {friend.days_since_contact} day{friend.days_since_contact !== 1 ? 's' : ''} ago
              </p>
            </div>
            <span className={`badge badge-sm gap-1 ${getStatusColor(friend.status)}`}>
              {getStatusLabel(friend.status)}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {friend.tags.map((tag, index) => (
              <span key={index} className="badge badge-outline badge-sm">
                {tag}
              </span>
            ))}
          </div>

          {/* Bio */}
          <p className="text-sm text-base-content/70 line-clamp-2 flex-grow">{friend.bio}</p>

          {/* Goal Info */}
          <div className="text-xs text-base-content/60 border-t pt-2">
            Goal: Every {friend.goal} days • Next due: {friend.next_due_date}
          </div>
        </div>
      </div>
    </Link>
  );
};
