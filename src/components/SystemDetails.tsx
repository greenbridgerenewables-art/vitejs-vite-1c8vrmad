import React, { useRef, useState } from 'react';
import { SystemDetails } from '../types';
import { scanNameplate } from '../services/geminiService';

interface Props {
  data: SystemDetails;
  onChange: (field: keyof SystemDetails, value: any) => void;
}

export const SystemDetailsForm: React.FC<Props> = ({ data, onChange }) => {
  const [scanning, setScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanning(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      try {
        const result = await scanNameplate(base64);
        if (result.voc) onChange('vocStc', result.voc);
        if (result.isc) onChange('iscStc', result.isc);
        if (result.module) onChange('moduleModel', result.module);
        alert("Data extracted from nameplate!");
      } catch (err) {
        console.error(err);
        alert("Failed to extract data from image.");
      } finally {
        setScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const Input = ({ label, field, placeholder = "" }: { label: string, field: keyof SystemDetails, placeholder?: string }) => (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</label>
      <input
        type="text"
        value={data[field] as string}
        onChange={(e) => onChange(field, e.target.value)}
        placeholder={placeholder}
        className="w-full p-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 focus:border-greenbridge-500 transition-colors shadow-sm"
      />
    </div>
  );

  const Checkbox = ({ label, field }: { label: string, field: keyof SystemDetails }) => (
    <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors mt-auto" onClick={() => onChange(field, !data[field])}>
       <input
        type="checkbox"
        checked={data[field] as boolean}
        onChange={(e) => onChange(field, e.target.checked)}
        className="w-5 h-5 text-greenbridge-600 rounded focus:ring-greenbridge-500 cursor-pointer"
      />
      <label className="text-sm font-medium text-gray-700 cursor-pointer select-none">{label}</label>
    </div>
  );

  const IsolatorCard = ({ title, prefix }: { title: string, prefix: 'dc' | 'ac' }) => (
    <div className="space-y-4 p-4 border border-gray-100 rounded-xl bg-gray-50/50 flex flex-col h-full">
        <div className="flex items-center gap-2 text-greenbridge-700 border-b border-gray-200 pb-2">
            <h3 className="font-bold text-sm uppercase">{title}</h3>
        </div>
        <div className="space-y-4 flex-1 flex flex-col">
            <div className="grid grid-cols-2 gap-3">
                <Input label="Rating (A)" field={`${prefix}IsolatorRatingA` as keyof SystemDetails} />
                <Input label="Rating (V)" field={`${prefix}IsolatorRatingV` as keyof SystemDetails} />
            </div>
            <Input label="Location" field={`${prefix}IsolatorLocation` as keyof SystemDetails} />
            <Checkbox label="Functional Check Pass" field={`${prefix}IsolatorFuncCheck` as keyof SystemDetails} />
        </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
       <div className="flex justify-between items-start mb-6">
        <h2 className="text-xl font-bold text-greenbridge-900">
            System Configuration
        </h2>
        <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={scanning}
            className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-100 border border-green-200 transition-colors active:scale-95"
        >
            {scanning ? 'Scanning...' : 'Scan Nameplate'}
        </button>
        <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleImageUpload}
        />
      </div>

      {/* Grid Layout: 1 col mobile, 2 cols tablet+ (2x2 layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Module Section */}
        <div className="space-y-4 p-4 border border-gray-100 rounded-xl bg-gray-50/50 h-full">
            <div className="flex items-center gap-2 text-greenbridge-700 border-b border-gray-200 pb-2">
                <h3 className="font-bold text-sm uppercase">Module Details</h3>
            </div>
            <div className="space-y-4">
                <Input label="Module Model" field="moduleModel" placeholder="e.g. SunPower 400W" />
                <div className="grid grid-cols-2 gap-3">
                    <Input label="Voc (STC)" field="vocStc" />
                    <Input label="Isc (STC)" field="iscStc" />
                </div>
            </div>
        </div>

        {/* DC Isolator Section */}
        <IsolatorCard title="DC Isolator" prefix="dc" />

        {/* Inverter Section */}
         <div className="space-y-4 p-4 border border-gray-100 rounded-xl bg-gray-50/50 flex flex-col h-full">
            <div className="flex items-center gap-2 text-greenbridge-700 border-b border-gray-200 pb-2">
                <h3 className="font-bold text-sm uppercase">Inverter</h3>
            </div>
            <div className="space-y-4 flex-1 flex flex-col">
                <Input label="Make & Model" field="inverterMakeModel" />
                <Input label="Serial Number" field="inverterSerial" />
                <Checkbox label="Functional Check Pass" field="inverterFuncCheck" />
            </div>
        </div>

        {/* AC Isolator Section */}
        <IsolatorCard title="AC Isolator" prefix="ac" />

      </div>
    </div>
  );
};