import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-base-50 to-base-100 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-32 h-32 bg-error/20 rounded-full flex items-center justify-center">
              <AlertCircle size={64} className="text-error" />
            </div>
          </div>
        </div>

        <h1 className="text-5xl font-bold text-base-content mb-3">404</h1>
        <p className="text-2xl font-semibold text-base-content mb-2">Page Not Found</p>
        <p className="text-base-content/70 mb-8 max-w-md">
          Oops! The page you're looking for doesn't exist. Let's get you back to your friends.
        </p>

        <Link to="/" className="btn btn-primary gap-2">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};
