export const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-base-50">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-primary/20"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
        </div>
        <p className="text-base-content/70 text-lg font-medium">Loading your friends...</p>
      </div>
    </div>
  );
};
