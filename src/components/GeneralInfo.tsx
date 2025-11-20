import React from 'react';
import { GeneralInfo } from '../types';

interface Props {
  data: GeneralInfo;
  onChange: (field: keyof GeneralInfo, value: string) => void;
}

export const GeneralInfoForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-xl font-bold text-greenbridge-900 mb-4">
        Project Information
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Verification Type */}
        <div className="col-span-1 md:col-span-2 flex flex-col sm:flex-row gap-4 sm:gap-6 bg-gray-50 p-4 rounded-md border border-gray-100">
           <label className="flex items-center gap-3 cursor-pointer hover:bg-white p-2 rounded transition-colors flex-1">
             <input 
               type="radio" 
               name="vType" 
               checked={data.verificationType === 'initial'}
               onChange={() => onChange('verificationType', 'initial')}
               className="w-5 h-5 text-greenbridge-600 focus:ring-greenbridge-500"
             />
             <span className="font-medium text-gray-800">Initial Verification</span>
           </label>
           <label className="flex items-center gap-3 cursor-pointer hover:bg-white p-2 rounded transition-colors flex-1">
             <input 
               type="radio" 
               name="vType" 
               checked={data.verificationType === 'periodic'}
               onChange={() => onChange('verificationType', 'periodic')}
               className="w-5 h-5 text-greenbridge-600 focus:ring-greenbridge-500"
             />
             <span className="font-medium text-gray-800">Periodic Verification</span>
           </label>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Reference Number</label>
          <input 
            type="text" 
            value={data.reference} 
            onChange={(e) => onChange('reference', e.target.value)}
            className="w-full p-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 focus:border-greenbridge-500 shadow-sm"
            placeholder="e.g. REF-2024-001"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Date</label>
          <input 
            type="date" 
            value={data.date} 
            onChange={(e) => onChange('date', e.target.value)}
            className="w-full p-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 focus:border-greenbridge-500 shadow-sm"
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-gray-700">Installation Address</label>
          <textarea 
            value={data.siteAddress} 
            onChange={(e) => onChange('siteAddress', e.target.value)}
            className="w-full p-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 focus:border-greenbridge-500 shadow-sm"
            rows={2}
            placeholder="Full site address..."
          />
        </div>

        <div className="space-y-2 md:col-span-2">
           <label className="text-sm font-medium text-gray-700">Description of Work</label>
           <input 
            type="text" 
            value={data.description} 
            onChange={(e) => onChange('description', e.target.value)}
            className="w-full p-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 focus:border-greenbridge-500 shadow-sm"
            placeholder="Brief description of the installation..."
           />
        </div>

        <div className="space-y-2">
           <label className="text-sm font-medium text-gray-700">Test Instruments</label>
           <input 
            type="text" 
            value={data.testInstruments} 
            onChange={(e) => onChange('testInstruments', e.target.value)}
            className="w-full p-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 focus:border-greenbridge-500 shadow-sm"
            placeholder="e.g. Fluke 1664 FC"
           />
        </div>

        <div className="space-y-2">
           <label className="text-sm font-medium text-gray-700">Inspector Name</label>
           <input 
            type="text" 
            value={data.inspector} 
            onChange={(e) => onChange('inspector', e.target.value)}
            className="w-full p-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 focus:border-greenbridge-500 shadow-sm"
           />
        </div>
      </div>
    </div>
  );
};