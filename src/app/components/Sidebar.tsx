import { Home, Trash2, Info, MapPin, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface SidebarProps {
  binStatuses: {
    [key: string]: 'normal' | 'half' | 'full';
  };
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ binStatuses, isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const activeView = location.pathname;

  const bins = [
    { id: 'bin01', name: 'Bin 01', location: 'Andheri East', coords: '19.1197° N, 72.8464° E' },
    { id: 'bin02', name: 'Bin 02', location: 'Bandra West', coords: '19.0596° N, 72.8295° E' },
    { id: 'bin03', name: 'Bin 03', location: 'Kurla', coords: '19.0728° N, 72.8826° E' },
  ];

  const getStatusColor = (status: 'normal' | 'half' | 'full') => {
    switch (status) {
      case 'normal':
        return 'bg-[#2ECC71]';
      case 'half':
        return 'bg-[#F4D03F]';
      case 'full':
        return 'bg-[#E74C3C]';
      default:
        return 'bg-gray-400';
    }
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={`
          w-[260px] bg-white border-r border-gray-200 h-screen flex flex-col
          fixed lg:static top-0 left-0 z-50
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#E8F5EA] rounded-lg flex items-center justify-center">
              <Trash2 className="w-6 h-6 text-[#2E7D32]" />
            </div>
            <div className="flex-1">
              <h1 className="text-base font-semibold text-gray-900">Smart Waste</h1>
              <p className="text-xs text-gray-600">Management System</p>
            </div>
            {/* Close button for mobile */}
            <button
              onClick={onClose}
              className="lg:hidden w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <button
            onClick={() => handleNavigate('/home')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-2 relative ${activeView === '/home'
                ? 'bg-[#F0F9F1] text-[#2E7D32]'
                : 'text-gray-700 hover:bg-gray-50'
              }`}
          >
            {activeView === '/home' && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2E7D32] rounded-r" />
            )}
            <Home className="w-5 h-5" />
            <span className="font-medium">Home</span>
          </button>

          <div className="mt-4">
            <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Bins
            </div>
            {bins.map((bin) => {
              const binPath = `/bin/${bin.id}`;
              const isActive = activeView === binPath;
              return (
                <button
                  key={bin.id}
                  onClick={() => handleNavigate(binPath)}
                  className={`w-full flex items-start gap-3 px-4 py-3 rounded-lg transition-colors mb-2 relative ${isActive
                      ? 'bg-[#F0F9F1] text-[#2E7D32]'
                      : 'text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2E7D32] rounded-r" />
                  )}
                  <div className="flex items-center justify-center pt-1">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(binStatuses[bin.id])}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-sm">{bin.name} – {bin.location}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <MapPin className="w-3 h-3" />
                      {bin.coords}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => handleNavigate('/about')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mt-4 relative ${activeView === '/about'
                ? 'bg-[#F0F9F1] text-[#2E7D32]'
                : 'text-gray-700 hover:bg-gray-50'
              }`}
          >
            {activeView === '/about' && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2E7D32] rounded-r" />
            )}
            <Info className="w-5 h-5" />
            <span className="font-medium">About</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 text-center">
            © 2026 Ecomitra
          </div>
        </div>
      </div>
    </>
  );
}