import React, { useState } from 'react';
import { Icons } from './Icons';
import { GeminiService } from '../services/geminiService';
import { DamageReport } from '../types';

const AIDamageAssess: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<DamageReport | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setReport(null); // Reset previous report
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;
    
    setLoading(true);
    try {
      // Extract base64 part
      const base64Data = selectedImage.split(',')[1];
      const result = await GeminiService.analyzeDamage(base64Data);
      setReport(result);
    } catch (error) {
      alert("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 max-w-4xl mx-auto w-full">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800">AI Damage Assessment</h2>
        <p className="text-slate-500">Upload drone or CCTV footage frames to automatically assess structural damage in AP districts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center min-h-[300px]">
          {selectedImage ? (
            <div className="relative w-full h-full">
              <img src={selectedImage} alt="Upload" className="w-full h-64 object-cover rounded-lg" />
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 bg-white p-1 rounded-full shadow-md"
              >
                <Icons.Close className="w-5 h-5 text-red-500" />
              </button>
            </div>
          ) : (
            <div className="text-center">
              <label className="cursor-pointer flex flex-col items-center gap-3 p-8 border-2 border-dashed border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                <Icons.Camera className="w-12 h-12 text-slate-400" />
                <span className="text-slate-600 font-medium">Click to Upload Image</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>
          )}

          <button
            onClick={analyzeImage}
            disabled={!selectedImage || loading}
            className={`mt-6 w-full py-3 rounded-lg font-bold text-white transition-all
              ${!selectedImage ? 'bg-slate-300 cursor-not-allowed' : 
                loading ? 'bg-blue-400 cursor-wait' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30'}
            `}
          >
            {loading ? 'Analyzing with Gemini AI...' : 'Generate Damage Report'}
          </button>
        </div>

        {/* Report Section */}
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 min-h-[300px]">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p>Processing visual data...</p>
            </div>
          ) : report ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <h3 className="font-bold text-slate-800">Assessment Result</h3>
                <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${
                  report.priorityLevel.toLowerCase().includes('critical') ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                }`}>
                  Priority: {report.priorityLevel}
                </span>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Summary</p>
                <p className="text-sm text-slate-800">{report.summary}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded border border-slate-200">
                   <p className="text-xs font-semibold text-slate-500">Human Presence</p>
                   <p className={`font-bold ${report.humanPresenceDetected ? 'text-red-600' : 'text-green-600'}`}>
                     {report.humanPresenceDetected ? 'DETECTED' : 'None Visible'}
                   </p>
                </div>
                <div className="bg-white p-3 rounded border border-slate-200">
                   <p className="text-xs font-semibold text-slate-500">Est. Damage Cost</p>
                   <p className="font-bold text-slate-800">{report.estimatedCost}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Structural Analysis</p>
                <p className="text-sm text-slate-700 mt-1">{report.structuralDamage}</p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 text-center text-sm p-8">
              Analysis report will appear here after AI processing.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIDamageAssess;
