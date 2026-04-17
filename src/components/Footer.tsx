import { Heart, Github, Mail } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-base-300 to-base-200 border-t border-base-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold">K</span>
              </div>
              <h3 className="text-lg font-bold text-primary">KeenKeeper</h3>
            </div>
            <p className="text-sm text-base-content/70">Keep your friendships alive and meaningful</p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-base-content">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-base-content/70 hover:text-primary transition">Home</a></li>
              <li><a href="/timeline" className="text-base-content/70 hover:text-primary transition">Timeline</a></li>
              <li><a href="/stats" className="text-base-content/70 hover:text-primary transition">Stats</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-base-content">Get in Touch</h4>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-full bg-base-200 text-base-content/70 hover:bg-primary hover:text-white transition">
                <Mail size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-base-200 text-base-content/70 hover:bg-primary hover:text-white transition">
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-base-300 pt-6"></div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-base-content/70">
          <p>© {currentYear} KeenKeeper. All rights reserved.</p>
          <div className="flex items-center gap-1">
            Made with <Heart size={16} className="text-error" /> for meaningful friendships
          </div>
        </div>
      </div>
    </footer>
  );
};
