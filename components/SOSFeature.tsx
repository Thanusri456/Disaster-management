import React, { useState } from 'react';
import { Icons } from './Icons';

const SOSFeature: React.FC = () => {
  const [status, setStatus] = useState<'IDLE' | 'LOCATING' | 'SENT'>('IDLE');
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);

  const handleSOS = () => {
    setStatus('LOCATING');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Simulate sending to backend
          setTimeout(() => {
            setLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
            setStatus('SENT');
          }, 1500);
        },
        (error) => {
          alert('Could not access location. Please enable GPS.');
          setStatus('IDLE');
        }
      );
    } else {
      alert('Geolocation not supported');
      setStatus('IDLE');
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 max-w-lg mx-auto w-full">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Emergency Assistance</h2>
        <p className="text-slate-500">Press the button below to instantly share your live location with AP Disaster Response Force.</p>
      </div>

      <button
        onClick={handleSOS}
        disabled={status !== 'IDLE'}
        className={`
          relative w-64 h-64 rounded-full flex flex-col items-center justify-center
          transition-all duration-500 shadow-2xl
          ${status === 'SENT' ? 'bg-green-500' : 'bg-red-600 hover:bg-red-700 active:scale-95'}
        `}
      >
        {status === 'IDLE' && (
          <>
            <div className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-20"></div>
            <Icons.Phone className="w-20 h-20 text-white mb-2" />
            <span className="text-2xl font-bold text-white tracking-widest">SOS</span>
            <span className="text-white/80 text-sm mt-1">TAP FOR HELP</span>
          </>
        )}
        
        {status === 'LOCATING' && (
           <>
             <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-4"></div>
             <span className="text-white font-bold animate-pulse">Acquiring GPS...</span>
           </>
        )}

        {status === 'SENT' && (
          <>
            <Icons.Verified className="w-24 h-24 text-white mb-2" />
            <span className="text-xl font-bold text-white">ALERT SENT!</span>
            <span className="text-white/90 text-xs mt-2 px-6 text-center">
              Responders notified at {location?.lat.toFixed(4)}, {location?.lng.toFixed(4)}
            </span>
          </>
        )}
      </button>

      {status === 'SENT' && (
        <div className="mt-8 bg-blue-50 border border-blue-200 p-4 rounded-lg text-center w-full">
          <h3 className="font-bold text-blue-800 mb-1">Stay Calm</h3>
          <p className="text-sm text-blue-600">
            Do not move unless your location is unsafe. Keep your phone battery for emergency calls.
          </p>
          <button 
            onClick={() => setStatus('IDLE')}
            className="mt-4 text-sm text-slate-500 underline"
          >
            Cancel Alert (If accidental)
          </button>
        </div>
      )}
    </div>
  );
};

export default SOSFeature;
