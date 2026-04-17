import { useState, useEffect } from 'react';
import { Banner, FriendCard, Loading } from '../components';
import type { Friend } from '../types';
import friendsData from '../data/friends.json';

export const Home = () => {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setFriends(friendsData as Friend[]);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-50 to-base-100">
      {/* Banner Section */}
      <Banner friends={friends} />

      {/* Friends Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-base-content mb-8">Your Friends</h2>
        
        {friends.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-base-content/70">No friends added yet. Start building your network!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {friends.map((friend) => (
              <FriendCard key={friend.id} friend={friend} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
