import React, { useState } from 'react';
import APMap from './APMap';
import { MOCK_DISTRICTS, MOCK_ALERTS } from '../constants';
import { Icons } from './Icons';
import { District, Severity } from '../types';

const Dashboard: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const criticalCount = MOCK_DISTRICTS.filter(d => d.riskLevel === Severity.CRITICAL || d.riskLevel === Severity.HIGH).length;
  
  // Simulated SOS data for map
  const sosData = [
    { lat: 17.7, lng: 83.25, message: "Flood trapped family of 4" },
    { lat: 16.55, lng: 80.68, message: "Medical emergency, road blocked" }
  ];

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-lg">
            <Icons.ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Critical Districts</p>
            <p className="text-2xl font-bold text-slate-800">{criticalCount}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <Icons.Rain className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Avg Rainfall (AP)</p>
            <p className="text-2xl font-bold text-slate-800">58mm</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
            <Icons.Phone className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Active SOS</p>
            <p className="text-2xl font-bold text-slate-800">12</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg">
            <Icons.Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Rescue Teams</p>
            <p className="text-2xl font-bold text-slate-800">45 Deployed</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        
        {/* Map Section */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Icons.Map className="w-5 h-5 text-blue-600" />
              Live Andhra Pradesh Status
            </h2>
            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full animate-pulse">
              LIVE UPDATES
            </span>
          </div>
          <div className="flex-1 p-2 min-h-[400px]">
            <APMap 
              districts={MOCK_DISTRICTS} 
              sosLocations={sosData}
              onDistrictSelect={setSelectedDistrict}
            />
          </div>
        </div>

        {/* Info/Alerts Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800">
              {selectedDistrict ? `District: ${selectedDistrict.name}` : 'Recent Alerts'}
            </h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {selectedDistrict ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                <div className={`p-4 rounded-lg border-l-4 ${
                  selectedDistrict.riskLevel === Severity.CRITICAL ? 'bg-red-50 border-red-500' :
                  selectedDistrict.riskLevel === Severity.HIGH ? 'bg-orange-50 border-orange-500' : 'bg-green-50 border-green-500'
                }`}>
                  <p className="text-sm font-bold uppercase text-slate-500">Risk Level</p>
                  <p className="text-xl font-bold">{selectedDistrict.riskLevel}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-3 rounded-lg">
                     <p className="text-xs text-slate-500">Wind</p>
                     <p className="font-semibold">{selectedDistrict.windSpeed} km/h</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg">
                     <p className="text-xs text-slate-500">Rain</p>
                     <p className="font-semibold">{selectedDistrict.rainfall} mm</p>
                  </div>
                </div>

                <div>
                   <h3 className="text-sm font-semibold mb-2">Active Disasters</h3>
                   {selectedDistrict.activeDisasters.length > 0 ? (
                     <div className="flex flex-wrap gap-2">
                       {selectedDistrict.activeDisasters.map(d => (
                         <span key={d} className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium">
                           {d}
                         </span>
                       ))}
                     </div>
                   ) : <p className="text-sm text-slate-500">None reported.</p>}
                </div>

                <button 
                  onClick={() => setSelectedDistrict(null)}
                  className="w-full mt-4 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg"
                >
                  Back to Alerts
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {MOCK_ALERTS.map(alert => (
                  <div key={alert.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        alert.severity === Severity.CRITICAL ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {alert.severity}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {alert.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                    <h4 className="font-semibold text-sm text-slate-800">{alert.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{alert.description}</p>
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-blue-600">
                      <Icons.Verified className="w-3 h-3" />
                      {alert.source}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
