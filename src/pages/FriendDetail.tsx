import { useParams, useNavigate } from 'react-router-dom';
import { Mail, Phone, MessageCircle, Video, Clock, Target, ArchiveRestore, Trash2, Edit2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import type { Friend, InteractionType } from '../types';
import { useTimeline } from '../context/TimelineContext';
import friendsData from '../data/friends.json';

export const FriendDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [friend, setFriend] = useState<Friend | null>(null);
  const { addEntry } = useTimeline();

  useEffect(() => {
    const foundFriend = (friendsData as Friend[]).find(f => f.id === Number(id));
    if (!foundFriend) {
      navigate('/404');
    } else {
      setFriend(foundFriend);
    }
  }, [id, navigate]);

  if (!friend) {
    return null;
  }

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

  const handleInteraction = (type: InteractionType) => {
    addEntry(friend.id, friend.name, type);
    const typeLabel = type.charAt(0).toUpperCase() + type.slice(1);
    toast.success(`${typeLabel} logged with ${friend.name}!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-50 to-base-100 py-8 px-4">
      <Toaster position="top-right" />
      
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="btn btn-ghost gap-2 mb-6"
        >
          ← Back to Friends
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Friend Info */}
          <div className="lg:col-span-1">
            {/* Profile Card */}
            <div className="card bg-white shadow-lg">
              <div className="card-body p-6">
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <div className="avatar">
                    <div className="w-32 rounded-full ring ring-primary ring-offset-2">
                      <img src={friend.picture} alt={friend.name} />
                    </div>
                  </div>
                </div>

                {/* Friend Info */}
                <h1 className="text-2xl font-bold text-center mb-2">{friend.name}</h1>
                
                {/* Status Badge */}
                <div className="flex justify-center mb-4">
                  <span className={`badge badge-lg gap-1 ${getStatusColor(friend.status)}`}>
                    {friend.status === 'almost due' ? 'Almost Due' : friend.status.charAt(0).toUpperCase() + friend.status.slice(1)}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  {friend.tags.map((tag, index) => (
                    <span key={index} className="badge badge-outline">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-center text-base-content/70 mb-4 text-sm">{friend.bio}</p>

                {/* Email */}
                <div className="flex items-center gap-2 text-sm mb-4 p-3 bg-base-200 rounded">
                  <Mail size={18} className="text-primary" />
                  <span className="text-base-content/70 truncate">{friend.email}</span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <button className="btn btn-outline btn-sm w-full gap-2">
                    <Clock size={18} />
                    Snooze 2 Weeks
                  </button>
                  <button className="btn btn-outline btn-sm w-full gap-2">
                    <ArchiveRestore size={18} />
                    Archive
                  </button>
                  <button className="btn btn-outline btn-error btn-sm w-full gap-2">
                    <Trash2 size={18} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              {/* Days Since Contact */}
              <div className="card bg-white shadow">
                <div className="card-body p-4">
                  <p className="text-xs text-base-content/70 uppercase font-semibold">Days Since Contact</p>
                  <p className="text-3xl font-bold text-primary mt-2">{friend.days_since_contact}</p>
                </div>
              </div>

              {/* Goal */}
              <div className="card bg-white shadow">
                <div className="card-body p-4">
                  <p className="text-xs text-base-content/70 uppercase font-semibold">Goal (days)</p>
                  <p className="text-3xl font-bold text-info mt-2">{friend.goal}</p>
                </div>
              </div>

              {/* Next Due Date */}
              <div className="card bg-white shadow">
                <div className="card-body p-4">
                  <p className="text-xs text-base-content/70 uppercase font-semibold">Next Due</p>
                  <p className="text-sm font-bold text-warning mt-2">{friend.next_due_date}</p>
                </div>
              </div>
            </div>

            {/* Relationship Goal Card */}
            <div className="card bg-white shadow">
              <div className="card-body">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-info/20 p-3 rounded-lg">
                      <Target className="text-info" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base-content">Relationship Goal</h3>
                      <p className="text-sm text-base-content/70">Contact every {friend.goal} days</p>
                    </div>
                  </div>
                  <button className="btn btn-sm btn-ghost gap-1">
                    <Edit2 size={16} />
                    Edit
                  </button>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-base-200 rounded-full h-3">
                  <div
                    className="bg-info h-3 rounded-full transition-all duration-300"
                    style={{ width: `${(friend.days_since_contact / friend.goal) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-base-content/70 mt-2">
                  {Math.max(0, friend.goal - friend.days_since_contact)} days remaining
                </p>
              </div>
            </div>

            {/* Quick Check-In Card */}
            <div className="card bg-white shadow">
              <div className="card-body">
                <h3 className="font-bold text-lg text-base-content mb-4">Quick Check-In</h3>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleInteraction('call')}
                    className="btn btn-primary gap-2"
                  >
                    <Phone size={20} />
                    <span className="hidden sm:inline">Call</span>
                  </button>
                  <button
                    onClick={() => handleInteraction('text')}
                    className="btn btn-primary gap-2"
                  >
                    <MessageCircle size={20} />
                    <span className="hidden sm:inline">Text</span>
                  </button>
                  <button
                    onClick={() => handleInteraction('video')}
                    className="btn btn-primary gap-2"
                  >
                    <Video size={20} />
                    <span className="hidden sm:inline">Video</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
