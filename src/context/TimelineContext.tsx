import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { TimelineEntry, InteractionType } from '../types';

interface TimelineContextType {
  entries: TimelineEntry[];
  addEntry: (friendId: number, friendName: string, type: InteractionType) => void;
}

const TimelineContext = createContext<TimelineContextType | undefined>(undefined);

export const TimelineProvider = ({ children }: { children: ReactNode }) => {
  const [entries, setEntries] = useState<TimelineEntry[]>([]);

  const addEntry = (friendId: number, friendName: string, type: InteractionType) => {
    const now = new Date();
    const newEntry: TimelineEntry = {
      id: `${friendId}-${Date.now()}`,
      friendId,
      friendName,
      type,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} with ${friendName}`,
      date: now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      timestamp: now.getTime(),
    };
    setEntries((prev) => [newEntry, ...prev]);
  };

  return (
    <TimelineContext.Provider value={{ entries, addEntry }}>
      {children}
    </TimelineContext.Provider>
  );
};

export const useTimeline = () => {
  const context = useContext(TimelineContext);
  if (!context) {
    throw new Error('useTimeline must be used within TimelineProvider');
  }
  return context;
};
