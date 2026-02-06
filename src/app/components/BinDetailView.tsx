import { MapPin, Trash2, Battery, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';

import { CircularProgress } from './CircularProgress';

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

interface BinDetailViewProps {
  binId: string;
  binData: BinData;
}

export function BinDetailView({ binData }: BinDetailViewProps) {
  const getStatusBadge = (status: 'normal' | 'half' | 'full') => {
    switch (status) {
      case 'normal':
        return <Badge className="bg-[#2ECC71] hover:bg-[#27AE60] text-white">Normal</Badge>;
      case 'half':
        return <Badge className="bg-[#F4D03F] hover:bg-[#F1C40F] text-gray-900">50% Full</Badge>;
      case 'full':
        return <Badge className="bg-[#E74C3C] hover:bg-[#C0392B] text-white">100% Full</Badge>;
      default:
        return <Badge className="bg-gray-500 text-white">Unknown</Badge>;
    }
  };

  const getStatusColor = (level: number) => {
    if (level >= 100) return 'bg-[#E74C3C]';
    if (level >= 50) return 'bg-[#F4D03F]';
    return 'bg-[#2ECC71]';
  };

  const getProgressHexColor = (level: number) => {
    if (level >= 100) return '#E74C3C';
    if (level >= 50) return '#F4D03F';
    return '#2E7D32';
  };

  return (
    <div className="p-8 bg-[#F6F8F7] min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-[#E8F5E9] rounded-xl flex items-center justify-center">
                <Trash2 className="w-8 h-8 text-[#2E7D32]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[#1F2937] mb-1">{binData.name}</h1>
                <p className="text-lg text-[#6B7280] mb-2">{binData.location}</p>
                <div className="flex items-center gap-2 text-[#6B7280]">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{binData.coords}</span>
                </div>
              </div>
            </div>
            {getStatusBadge(binData.status)}
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-[#1976D2]" />
              </div>
              <h3 className="font-semibold text-[#1F2937]">Compartment Levels</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-x-2 gap-y-4 place-items-center">
              <div className="flex flex-col items-center">
                <CircularProgress value={binData.compartmentFillLevels.wet} size={60} strokeWidth={5} fontSize="text-sm" color={getProgressHexColor(binData.compartmentFillLevels.wet)} />
                <span className="text-xs text-[#4B5563] mt-1 font-medium">Wet</span>
              </div>
              <div className="flex flex-col items-center">
                <CircularProgress value={binData.compartmentFillLevels.dry} size={60} strokeWidth={5} fontSize="text-sm" color={getProgressHexColor(binData.compartmentFillLevels.dry)} />
                <span className="text-xs text-[#4B5563] mt-1 font-medium">Dry</span>
              </div>
              <div className="flex flex-col items-center">
                <CircularProgress value={binData.compartmentFillLevels.metal} size={60} strokeWidth={5} fontSize="text-sm" color={getProgressHexColor(binData.compartmentFillLevels.metal)} />
                <span className="text-xs text-[#4B5563] mt-1 font-medium">Metal</span>
              </div>
              <div className="flex flex-col items-center">
                <CircularProgress value={binData.compartmentFillLevels.plastic} size={60} strokeWidth={5} fontSize="text-sm" color={getProgressHexColor(binData.compartmentFillLevels.plastic)} />
                <span className="text-xs text-[#4B5563] mt-1 font-medium">Plastic</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                <Battery className="w-5 h-5 text-[#2E7D32]" />
              </div>
              <h3 className="font-semibold text-[#1F2937]">Battery Level</h3>
            </div>
            <div className="mb-3">
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-[#1F2937]">{binData.battery}</span>
                <span className="text-xl text-[#6B7280] mb-1">%</span>
              </div>
            </div>
            <Progress value={binData.battery} className="h-2" />
            <p className="text-xs text-[#6B7280] mt-2">IoT Sensor Battery</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#FFF3E0] rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#E65100]" />
              </div>
              <h3 className="font-semibold text-[#1F2937]">Last Emptied</h3>
            </div>
            <div className="mb-2">
              <span className="text-lg font-semibold text-[#1F2937]">{binData.lastEmptied.split(',')[0]}</span>
            </div>
            <p className="text-xs text-[#6B7280]">{binData.lastEmptied.split(',')[1]}</p>
          </div>
        </div>

        {/* Notification Status Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-[#1F2937] mb-6">Notification Status</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-[#FFFBEA] border border-[#FDB813] rounded-lg">
              <div className="flex-shrink-0">
                {binData.notifications.halfFull ? (
                  <CheckCircle className="w-6 h-6 text-[#F4D03F]" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-[#1F2937] mb-1">50% Fill Alert</h3>
                <p className="text-sm text-[#6B7280]">
                  {binData.notifications.halfFull
                    ? `Notification sent to ${binData.notifications.organization}`
                    : 'No notification sent yet'}
                </p>
              </div>
              {binData.notifications.halfFull && (
                <Badge className="bg-[#F4D03F] hover:bg-[#F1C40F] text-gray-900">Sent</Badge>
              )}
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#FDECEA] border border-[#E74C3C] rounded-lg">
              <div className="flex-shrink-0">
                {binData.notifications.full ? (
                  <CheckCircle className="w-6 h-6 text-[#E74C3C]" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-[#1F2937] mb-1">100% Fill Alert</h3>
                <p className="text-sm text-[#6B7280]">
                  {binData.notifications.full
                    ? `Urgent notification sent to ${binData.notifications.organization}`
                    : 'No notification sent yet'}
                </p>
              </div>
              {binData.notifications.full && (
                <Badge className="bg-[#E74C3C] hover:bg-[#C0392B] text-white">Sent</Badge>
              )}
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#E3F2FD] border border-[#2196F3] rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#BBDEFB] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-[#1976D2] font-semibold">ℹ️</span>
              </div>
              <div>
                <h4 className="font-semibold text-[#1F2937] mb-1">Smart Notification System</h4>
                <p className="text-sm text-[#6B7280]">
                  Notifications are automatically sent to {binData.notifications.organization} when fill levels reach critical thresholds. This ensures timely collection and prevents overflow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}