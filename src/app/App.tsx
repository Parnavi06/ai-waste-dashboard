import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useNavigate, Navigate, useParams } from 'react-router-dom';
import { HomeView } from './components/HomeView';
import { Landing } from './Pages/Landing';
import { Login } from './Pages/Login';
import { AboutView } from './components/AboutView';
import { BinDetailView } from './components/BinDetailView';
import { Sidebar } from './components/Sidebar';
import { Menu } from 'lucide-react';

interface BinData {
  id: string;
  name: string;
  location: string;
  coords: string;
  fillLevel: number;
  compartmentFillLevels: {
    wet: number;
    dry: number;
    metal: number;
    plastic: number;
  };
  battery: number;
  lastWasteType: string;
  lastEmptied: string;
  status: 'normal' | 'half' | 'full';
  notifications: {
    halfFull: boolean;
    full: boolean;
    organization: string;
  };
}

const binsData: { [key: string]: BinData } = {
  bin01: {
    id: 'bin01',
    name: 'Bin 01',
    location: 'Andheri East',
    coords: '19.1197° N, 72.8464° E',
    fillLevel: 45,
    compartmentFillLevels: {
      wet: 60,
      dry: 40,
      metal: 25,
      plastic: 55,
    },
    battery: 92,
    lastWasteType: 'Mixed Waste',
    lastEmptied: 'Jan 19, 2026, 08:30 AM',
    status: 'normal',
    notifications: {
      halfFull: false,
      full: false,
      organization: 'Mumbai Municipal Waste Dept.',
    },
  },
  bin02: {
    id: 'bin02',
    name: 'Bin 02',
    location: 'Bandra West',
    coords: '19.0596° N, 72.8295° E',
    fillLevel: 58,
    compartmentFillLevels: {
      wet: 75,
      dry: 45,
      metal: 30,
      plastic: 82,
    },
    battery: 85,
    lastWasteType: 'Organic',
    lastEmptied: 'Jan 18, 2026, 02:15 PM',
    status: 'half',
    notifications: {
      halfFull: true,
      full: false,
      organization: 'Mumbai Municipal Waste Dept.',
    },
  },
  bin03: {
    id: 'bin03',
    name: 'Bin 03',
    location: 'Kurla',
    coords: '19.0728° N, 72.8826° E',
    fillLevel: 100,
    compartmentFillLevels: {
      wet: 95,
      dry: 98,
      metal: 85,
      plastic: 92,
    },
    battery: 78,
    lastWasteType: 'Recyclables',
    lastEmptied: 'Jan 17, 2026, 11:45 AM',
    status: 'full',
    notifications: {
      halfFull: true,
      full: true,
      organization: 'Mumbai Municipal Waste Dept.',
    },
  },
};

const DashboardLayout = ({ binStatuses }: { binStatuses: any }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F6F8F7]">
      {/* Mobile hamburger button */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 w-10 h-10 bg-[#2E7D32] rounded-lg flex items-center justify-center text-white shadow-lg hover:bg-[#1B5E20] transition-colors"
      >
        <Menu className="w-6 h-6" />
      </button>

      <Sidebar
        binStatuses={binStatuses}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default function App() {
  const binStatuses = {
    bin01: binsData.bin01.status,
    bin02: binsData.bin02.status,
    bin03: binsData.bin03.status,
  };

  // Wrapper components to handle navigation props for Landing and Login
  const LandingWrapper = () => {
    const navigate = useNavigate();
    return <Landing onLoginClick={() => navigate('/login')} />;
  };

  const LoginWrapper = () => {
    const navigate = useNavigate();
    return (
      <Login
        onLoginSuccess={() => navigate('/home')}
        onBack={() => navigate('/')}
      />
    );
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingWrapper />} />
        <Route path="/login" element={<LoginWrapper />} />

        <Route element={<DashboardLayout binStatuses={binStatuses} />}>
          <Route path="/home" element={<HomeView />} />
          <Route path="/about" element={<AboutView />} />
          <Route path="/bin/:id" element={<BinDetailRoute binsData={binsData} />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

// Helper component to extract params
function BinDetailRoute({ binsData }: { binsData: { [key: string]: BinData } }) {
  const { id } = useParams();
  const bin = id ? binsData[id] : undefined;

  if (!bin || !id) {
    return <Navigate to="/home" replace />;
  }

  return <BinDetailView binId={id} binData={bin} />;
}