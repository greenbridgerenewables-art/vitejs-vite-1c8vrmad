import React, { useState } from 'react';
import { AppState, StringData, GeneralInfo, SystemDetails, INITIAL_STRING, INITIAL_SYSTEM } from './types';
import { GeneralInfoForm } from './components/GeneralInfo';
import { SystemDetailsForm } from './components/SystemDetails';
import { StringEditModal } from './components/StringEditModal';
import { ReportView } from './components/ReportView';
import { AIAnalysisModal } from './components/AIAnalysisModal';

// Initial State
const initialState: AppState = {
  general: {
    reference: '',
    date: new Date().toISOString().split('T')[0],
    siteAddress: '',
    description: '',
    testInstruments: '',
    inspector: '',
    verificationType: 'initial',
  },
  system: INITIAL_SYSTEM,
  strings: [
    { ...INITIAL_STRING, id: '1', name: 'String 1' }
  ],
  comments: ''
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(initialState);
  const [editingStringId, setEditingStringId] = useState<string | null>(null);
  const [showAI, setShowAI] = useState(false);

  // Handlers
  const updateGeneral = (field: keyof GeneralInfo, value: string) => {
    setState(prev => ({ ...prev, general: { ...prev.general, [field]: value } }));
  };

  const updateSystem = (field: keyof SystemDetails, value: any) => {
    setState(prev => ({ ...prev, system: { ...prev.system, [field]: value } }));
  };

  const addString = () => {
    const newString = { ...INITIAL_STRING, id: Math.random().toString(36).substring(7), name: `String ${state.strings.length + 1}` };
    setState(prev => ({ ...prev, strings: [...prev.strings, newString] }));
  };

  const updateString = (updated: StringData) => {
    setState(prev => ({
      ...prev,
      strings: prev.strings.map(s => s.id === updated.id ? updated : s)
    }));
    setEditingStringId(null);
  };

  const removeString = (id: string) => {
    if (confirm("Are you sure you want to delete this string?")) {
      setState(prev => ({
        ...prev,
        strings: prev.strings.filter(s => s.id !== id)
      }));
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Screen View */}
      <div className="min-h-screen pb-32 print:hidden bg-gray-50">
        
        {/* Header */}
        <header className="bg-greenbridge-900 text-white shadow-md sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-greenbridge-900 font-bold text-xl shadow-inner">
                GB
              </div>
              <div>
                <h1 className="font-bold text-xl leading-tight">Greenbridge</h1>
                <p className="text-sm text-greenbridge-100 opacity-90">Renewables PV Tester</p>
              </div>
            </div>
            <div className="flex gap-3">
               <button 
                 onClick={() => setShowAI(true)}
                 className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-lg transition-all text-white active:scale-95 font-bold text-sm"
                 title="Analyze with AI"
               >
                 AI Analysis
               </button>
               <button 
                 onClick={handlePrint}
                 className="px-4 py-2 bg-white text-greenbridge-900 rounded-full hover:bg-gray-100 shadow-lg transition-all active:scale-95 font-bold text-sm"
                 title="Print Report"
               >
                 Print
               </button>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 md:px-6 py-8">
          
          <GeneralInfoForm data={state.general} onChange={updateGeneral} />
          
          <SystemDetailsForm data={state.system} onChange={updateSystem} />

          {/* Strings Section */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-2xl font-bold text-greenbridge-900 flex items-center gap-3">
                 Strings Data
               </h2>
               <button 
                 onClick={addString}
                 className="flex items-center gap-2 bg-greenbridge-600 text-white px-5 py-3 rounded-xl hover:bg-greenbridge-700 shadow-md font-bold text-base transition-all active:scale-95"
               >
                 + Add String
               </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
               {state.strings.map((str, index) => (
                 <div key={str.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all p-6 relative group flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h3 className="font-bold text-xl text-gray-800">String {index + 1}</h3>
                          <p className="text-xs text-gray-500 font-medium mt-1">
                            {state.system.moduleModel ? `${str.quantity || '?'}x ${state.system.moduleModel}` : 'Configure System Details'}
                          </p>
                       </div>
                       <div className="flex gap-1">
                          <button 
                            onClick={() => removeString(str.id)}
                            className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors text-xs font-bold"
                          >
                             Delete
                          </button>
                       </div>
                    </div>
                    
                    <div className="space-y-3 text-sm text-gray-600 mb-6 flex-1">
                       <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                          <span className="font-medium">Voc (Test)</span>
                          <span className="font-mono font-bold text-gray-900 text-base">{str.testVoc ? `${str.testVoc} V` : '--'}</span>
                       </div>
                       <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                          <span className="font-medium">Isc (Test)</span>
                          <span className="font-mono font-bold text-gray-900 text-base">{str.testIsc ? `${str.testIsc} A` : '--'}</span>
                       </div>
                       <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                          <span className="font-medium">Riso (+)</span>
                          <span className="font-mono font-bold text-gray-900 text-base">{str.insulationPosEarth ? `${str.insulationPosEarth} MΩ` : '--'}</span>
                       </div>
                    </div>

                    <button 
                      onClick={() => setEditingStringId(str.id)}
                      className="w-full py-3.5 bg-green-50 text-greenbridge-700 font-bold rounded-xl hover:bg-green-100 flex items-center justify-center gap-2 transition-colors border border-green-100 text-base"
                    >
                      Edit Results
                    </button>
                 </div>
               ))}
            </div>
          </div>

          {/* Comments */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Inspector Comments</h2>
            <textarea
              value={state.comments}
              onChange={(e) => setState(prev => ({ ...prev, comments: e.target.value }))}
              className="w-full p-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 h-40"
              placeholder="Add any additional notes regarding the installation or test results..."
            />
          </div>

        </main>
      </div>

      {/* Print View (Hidden on screen) */}
      <ReportView state={state} />

      {/* Modals */}
      {editingStringId && (
        <StringEditModal 
          stringData={state.strings.find(s => s.id === editingStringId)!}
          onSave={updateString}
          onClose={() => setEditingStringId(null)}
          index={state.strings.findIndex(s => s.id === editingStringId)}
        />
      )}

      {showAI && <AIAnalysisModal state={state} onClose={() => setShowAI(false)} />}
    </>
  );
};

export default App;