import { Link, useLocation } from 'react-router-dom';
import { Home, Clock, TrendingUp } from 'lucide-react';

export const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/timeline', label: 'Timeline', icon: Clock },
    { path: '/stats', label: 'Stats', icon: TrendingUp },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-primary to-primary-focus shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-lg font-bold text-primary">K</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:inline">KeenKeeper</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex gap-1">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all font-medium ${ isActive(path)
                  ? 'bg-white text-primary shadow-md'
                  : 'text-white hover:bg-white/20'
                }`}
              >
                <Icon size={20} />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
