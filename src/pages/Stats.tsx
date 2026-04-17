import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { useTimeline } from '../context/TimelineContext';

export const Stats = () => {
  const { entries } = useTimeline();

  // Calculate interaction counts
  const callCount = entries.filter(e => e.type === 'call').length;
  const textCount = entries.filter(e => e.type === 'text').length;
  const videoCount = entries.filter(e => e.type === 'video').length;

  const data = [
    { name: 'Calls', value: callCount, color: '#3b82f6' },
    { name: 'Texts', value: textCount, color: '#06b6d4' },
    { name: 'Videos', value: videoCount, color: '#10b981' },
  ];

  const COLORS = ['#3b82f6', '#06b6d4', '#10b981'];

  const totalInteractions = callCount + textCount + videoCount;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-white p-3 rounded shadow-lg border border-base-300">
          <p className="font-semibold text-base-content">{payload[0].name}</p>
          <p className="text-primary font-bold">{payload[0].value} interactions</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-50 to-base-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-base-content mb-2">Friendship Analytics</h1>
          <p className="text-base-content/70">Visualize your interaction patterns</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {/* Total */}
          <div className="card bg-white shadow">
            <div className="card-body p-6">
              <p className="text-sm text-base-content/70 uppercase font-semibold">Total Interactions</p>
              <p className="text-4xl font-bold text-primary mt-3">{totalInteractions}</p>
            </div>
          </div>

          {/* Calls */}
          <div className="card bg-white shadow">
            <div className="card-body p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#3b82f6' }}></div>
                <p className="text-sm text-base-content/70 uppercase font-semibold">Calls</p>
              </div>
              <p className="text-4xl font-bold text-blue-500">{callCount}</p>
              {totalInteractions > 0 && (
                <p className="text-xs text-base-content/60 mt-2">
                  {((callCount / totalInteractions) * 100).toFixed(1)}% of total
                </p>
              )}
            </div>
          </div>

          {/* Texts */}
          <div className="card bg-white shadow">
            <div className="card-body p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#06b6d4' }}></div>
                <p className="text-sm text-base-content/70 uppercase font-semibold">Texts</p>
              </div>
              <p className="text-4xl font-bold text-cyan-500">{textCount}</p>
              {totalInteractions > 0 && (
                <p className="text-xs text-base-content/60 mt-2">
                  {((textCount / totalInteractions) * 100).toFixed(1)}% of total
                </p>
              )}
            </div>
          </div>

          {/* Videos */}
          <div className="card bg-white shadow">
            <div className="card-body p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#10b981' }}></div>
                <p className="text-sm text-base-content/70 uppercase font-semibold">Videos</p>
              </div>
              <p className="text-4xl font-bold text-green-500">{videoCount}</p>
              {totalInteractions > 0 && (
                <p className="text-xs text-base-content/60 mt-2">
                  {((videoCount / totalInteractions) * 100).toFixed(1)}% of total
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="card bg-white shadow">
          <div className="card-body p-8">
            <h2 className="text-2xl font-bold text-base-content mb-8">Interaction Distribution</h2>
            
            {totalInteractions === 0 ? (
              <div className="flex items-center justify-center h-96">
                <p className="text-lg text-base-content/70">
                  No interactions logged yet. Start logging interactions to see the chart!
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {data.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
