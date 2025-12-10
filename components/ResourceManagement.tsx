import React from 'react';
import { Icons } from './Icons';

const ResourceManagement: React.FC = () => {
  const resources = [
    { id: 1, type: 'Rescue Team', district: 'Visakhapatnam', status: 'Deployed', count: 12 },
    { id: 2, type: 'Food Packets', district: 'Vijayawada', status: 'Low Stock', count: 500 },
    { id: 3, type: 'Medical Kits', district: 'Guntur', status: 'Available', count: 150 },
    { id: 4, type: 'Boats', district: 'East Godavari', status: 'Deployed', count: 8 },
    { id: 5, type: 'Shelter', district: 'Nellore', status: 'Available', count: 3 }
  ];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Resource Allocation</h2>
          <p className="text-slate-500 text-sm">Manage disaster relief supplies across AP districts.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2">
          <Icons.Users className="w-4 h-4" />
          Deploy New Team
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex-1">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="p-4 font-semibold text-slate-600 text-sm">Resource Type</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">Location</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">Quantity</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">Status</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {resources.map((res) => (
                <tr key={res.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-slate-800 font-medium">{res.type}</td>
                  <td className="p-4 text-slate-600">{res.district}</td>
                  <td className="p-4 text-slate-600 font-mono">{res.count}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      res.status === 'Deployed' ? 'bg-blue-100 text-blue-700' :
                      res.status === 'Low Stock' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {res.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button className="text-blue-600 text-sm hover:underline font-medium">
                      Reallocate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ResourceManagement;
