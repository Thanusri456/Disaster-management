import React from 'react';
import { Icons } from './Icons';

const SafetyGuide: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto">
       <h2 className="text-2xl font-bold text-slate-800 mb-6">Community Safety & Awareness</h2>
       
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <Icons.Rain className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-2">Flood Safety</h3>
            <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
              <li>Move to higher ground immediately.</li>
              <li>Do not walk through moving water.</li>
              <li>Keep emergency kit ready (food, flashlight).</li>
              <li>Disconnect electrical appliances.</li>
            </ul>
         </div>

         <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
            <Icons.Wind className="w-10 h-10 text-orange-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-2">Cyclone Protocol</h3>
            <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
              <li>Secure windows and doors.</li>
              <li>Stay indoors during the eye of the storm.</li>
              <li>Keep battery radio for official updates.</li>
              <li>Store drinking water for 3 days.</li>
            </ul>
         </div>

         <div className="bg-red-50 p-6 rounded-xl border border-red-100">
            <Icons.Medical className="w-10 h-10 text-red-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-2">Emergency Contacts (AP)</h3>
            <ul className="text-sm text-slate-600 space-y-3">
              <li className="flex justify-between font-bold"><span>State Control Room:</span> <span>1070</span></li>
              <li className="flex justify-between font-bold"><span>District Control:</span> <span>1077</span></li>
              <li className="flex justify-between font-bold"><span>Ambulance:</span> <span>108</span></li>
              <li className="flex justify-between font-bold"><span>Police:</span> <span>100</span></li>
            </ul>
         </div>
       </div>

       <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
         <h3 className="text-lg font-bold text-slate-800 mb-4">Evacuation Checklist</h3>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {['Identity Documents (Aadhar/Ration)', 'First Aid Kit & Medications', 'Non-perishable Food & Water', 'Flashlight & Spare Batteries', 'Whistle (to signal for help)', 'Power Bank for Mobile'].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
         </div>
       </div>
    </div>
  );
};

export default SafetyGuide;
