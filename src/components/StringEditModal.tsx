import React, { useState, PropsWithChildren } from 'react';
import { StringData } from '../types';

interface Props {
  stringData: StringData;
  onSave: (data: StringData) => void;
  onClose: () => void;
  index: number;
}

export const StringEditModal: React.FC<Props> = ({ stringData, onSave, onClose, index }) => {
  const [data, setData] = useState<StringData>(stringData);

  const handleChange = (field: keyof StringData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const Section: React.FC<PropsWithChildren<{ title: string }>> = ({ title, children }) => (
    <div className="mb-6 border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 flex items-center gap-2">
        <h3 className="font-bold text-gray-800">{title}</h3>
      </div>
      <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
        {children}
      </div>
    </div>
  );

  const Input = ({ label, field, type = "text", placeholder = "" }: { label: string, field: keyof StringData, type?: string, placeholder?: string }) => (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</label>
      <input
        type={type}
        value={data[field] as string}
        onChange={(e) => handleChange(field, e.target.value)}
        placeholder={placeholder}
        className="w-full p-3 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-greenbridge-500 focus:border-greenbridge-500 transition-colors shadow-sm"
      />
    </div>
  );

  const Checkbox = ({ label, field }: { label: string, field: keyof StringData }) => (
    <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleChange(field, !data[field])}>
       <input
        type="checkbox"
        checked={data[field] as boolean}
        onChange={(e) => handleChange(field, e.target.checked)}
        className="w-5 h-5 text-greenbridge-600 rounded focus:ring-greenbridge-500 cursor-pointer"
      />
      <label className="text-sm font-medium text-gray-700 cursor-pointer select-none">{label}</label>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-5 border-b bg-greenbridge-900 text-white">
          <h2 className="text-xl font-bold">Editing String {index + 1}</h2>
          <button onClick={onClose} className="p-2 hover:bg-greenbridge-800 rounded-lg transition-colors font-bold">
            Close
          </button>
        </div>

        <div className="overflow-y-auto p-6 flex-1 bg-gray-50/30">
          
          <Section title="Wiring Details">
            <Input label="Quantity of Modules" field="quantity" type="number" />
            <Input label="Wiring Type" field="wiringType" placeholder="e.g. PV1-F" />
            <Input label="Phase CSA (mm²)" field="phaseCsa" />
            <Input label="Earth CSA (mm²)" field="earthCsa" />
          </Section>

          <Section title="Test Results">
             <Input label="Measured Voc (V)" field="testVoc" />
             <Input label="Measured Isc (A)" field="testIsc" />
             <Input label="Irradiance (W/m²)" field="irradiance" />
             <Checkbox label="Polarity Check Pass" field="polarityCheck" />
          </Section>

          <Section title="Insulation Resistance">
            <Input label="Test Voltage (V)" field="insulationTestVoltage" />
            <Input label="Pos - Earth (MΩ)" field="insulationPosEarth" />
            <Input label="Neg - Earth (MΩ)" field="insulationNegEarth" />
            <Input label="Earth Continuity (Ω)" field="earthContinuity" />
          </Section>

        </div>

        <div className="p-5 border-t bg-white flex justify-end gap-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <button onClick={onClose} className="px-6 py-3 text-gray-600 hover:text-gray-800 font-bold text-base rounded-lg hover:bg-gray-100 transition-colors">
            Cancel
          </button>
          <button onClick={() => onSave(data)} className="px-8 py-3 bg-greenbridge-600 text-white rounded-lg font-bold text-base hover:bg-greenbridge-700 shadow-lg active:scale-95 transition-all">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};