import { ArrowRight, Leaf, ShieldCheck, BarChart3, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';
interface LandingPageProps {
  onLoginClick: () => void;
}

export function Landing({ onLoginClick }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#F6F8F7] flex flex-col font-sans text-[#1F2937]">
      {/* Navigation */}
      <nav className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2E7D32] rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-[#2E7D32]">EcoSmart</span>
          </div>
          <button
            onClick={onLoginClick}
            className="px-5 py-2 text-sm font-medium text-white bg-[#2E7D32] rounded-lg hover:bg-[#1B5E20] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2E7D32]"
          >
            Log In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#E8F5E9] rounded-full blur-3xl opacity-50 z-0" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-[#C8E6C9] rounded-full blur-3xl opacity-50 z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 py-16">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5E9] border border-[#C8E6C9] text-[#2E7D32] text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4CAF50] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2E7D32]"></span>
              </span>
              Live Monitoring System
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-[#1F2937]">
              Smarter Waste Management for <span className="text-[#2E7D32]">Greener Cities</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
              Empower your municipality with real-time bin monitoring, AI-driven insights, and efficient route optimization. Join the revolution in sustainable urban living.
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={onLoginClick}
                className="px-8 py-4 text-base font-semibold text-white bg-[#2E7D32] rounded-xl hover:bg-[#1B5E20] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2"
              >
                Get Started Now <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 text-base font-semibold text-[#2E7D32] bg-white border border-[#2E7D32] rounded-xl hover:bg-[#F1F8E9] transition-all">
                Learn More
              </button>
            </div>
            
            <div className="pt-8 border-t border-gray-200 grid grid-cols-3 gap-8">
              <div>
                <h3 className="text-3xl font-bold text-[#1F2937]">24/7</h3>
                <p className="text-sm text-gray-500 mt-1">Real-time Monitoring</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-[#1F2937]">40%</h3>
                <p className="text-sm text-gray-500 mt-1">Cost Reduction</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-[#1F2937]">100+</h3>
                <p className="text-sm text-gray-500 mt-1">Smart Sensors</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1706987165963-99837c0926c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHklMjBncmVlbiUyMHdhc3RlJTIwbWFuYWdlbWVudCUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzcwODE0MTgzfDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Smart City Dashboard" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="font-semibold text-lg">Next Gen Tech</p>
                  <p className="text-sm opacity-90">Powered by Advanced AI Sensors</p>
                </div>
              </div>
            </div>
            {/* Floating cards */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-[#E8F5E9] p-2 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-[#2E7D32]" />
              </div>
              <div>
                <p className="text-xs text-gray-500">System Status</p>
                <p className="text-sm font-bold text-[#1F2937]">Operational</p>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="bg-[#FFF3E0] p-2 rounded-lg">
                <BarChart3 className="w-6 h-6 text-[#E65100]" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Efficiency</p>
                <p className="text-sm font-bold text-[#1F2937]">High</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base font-semibold text-[#2E7D32] tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
              Everything you need to manage city waste
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Smart Monitoring",
                desc: "Real-time fill level detection for all bin compartments using advanced IoT sensors.",
                icon: Globe
              },
              {
                title: "Route Optimization",
                desc: "AI-generated collection routes to minimize fuel consumption and carbon footprint.",
                icon: BarChart3
              },
              {
                title: "Data Analytics",
                desc: "Comprehensive insights into waste generation patterns to help plan better infrastructure.",
                icon: BarChart3
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-[#F9FAFB] p-8 rounded-2xl hover:bg-[#F0FDF4] transition-colors group cursor-pointer border border-transparent hover:border-[#2E7D32]/20">
                <div className="w-12 h-12 bg-[#2E7D32]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#2E7D32] transition-colors">
                  <feature.icon className="w-6 h-6 text-[#2E7D32] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-[#1F2937] mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="bg-[#1F2937] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-[#4CAF50]" />
            <span className="font-bold text-xl">EcoSmart</span>
          </div>
          <p className="text-gray-400 text-sm">© 2026 EcoSmart Waste Management Systems. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}