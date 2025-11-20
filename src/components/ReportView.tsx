import React from 'react';
import { AppState } from '../types';

interface Props {
  state: AppState;
}

// A component that strictly mimics the PDF layout for printing
export const ReportView: React.FC<Props> = ({ state }) => {
  const { general, strings, system, comments } = state;

  // Helper to generate table cells
  const Cell: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({ children, className = "", ...props }) => (
    <td className={`border border-black px-1 py-1 text-xs text-center ${className}`} {...props}>{children}</td>
  );
  
  const LabelCell: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({ children, className = "", ...props }) => (
     <td className={`border border-black px-2 py-1 text-xs font-bold bg-gray-100 ${className}`} {...props}>{children}</td>
  );

  return (
    <div className="hidden print:block bg-white text-black p-4 max-w-[210mm] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
         <div>
            <h1 className="text-2xl font-bold text-greenbridge-800">Greenbridge</h1>
            <h2 className="text-lg font-bold text-greenbridge-700">Renewables</h2>
         </div>
         <h2 className="text-xl font-bold mt-4">PV Array Test Report</h2>
      </div>

      {/* Certificate Box */}
      <div className="border border-black mb-4">
         <div className="flex border-b border-black">
            <div className="flex-1 p-2 font-bold text-center">PV System Verification Certificate</div>
            <div className="w-48 border-l border-black p-1 text-xs">
               <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 border border-black flex items-center justify-center`}>
                     {general.verificationType === 'initial' && <span className="text-[10px] leading-none">✓</span>}
                  </div>
                  Initial verification
               </div>
               <div className="flex items-center gap-2 mt-1">
                  <div className={`w-3 h-3 border border-black flex items-center justify-center`}>
                     {general.verificationType === 'periodic' && <span className="text-[10px] leading-none">✓</span>}
                  </div>
                  Periodic verification
               </div>
            </div>
         </div>
      </div>

      {/* General Info Grid */}
      <div className="border border-black mb-4 text-sm">
         <div className="flex border-b border-black">
            <div className="w-1/2 flex border-r border-black">
               <span className="font-bold bg-gray-100 p-1 w-24">Reference:</span>
               <span className="p-1 flex-1">{general.reference}</span>
            </div>
            <div className="w-1/2 flex">
               <span className="font-bold bg-gray-100 p-1 w-24">Date:</span>
               <span className="p-1 flex-1">{general.date}</span>
            </div>
         </div>
         
         <div className="flex border-b border-black">
            <div className="w-32 font-bold bg-gray-100 p-1 border-r border-black">Installation Address:</div>
            <div className="flex-1 p-1 whitespace-pre-wrap h-16">{general.siteAddress}</div>
         </div>

         <div className="flex border-b border-black">
            <div className="w-32 font-bold bg-gray-100 p-1 border-r border-black">Description of work:</div>
            <div className="flex-1 p-1">{general.description}</div>
         </div>
         
         <div className="flex border-b border-black">
            <div className="w-32 font-bold bg-gray-100 p-1 border-r border-black">Test Instruments:</div>
            <div className="flex-1 p-1">{general.testInstruments}</div>
         </div>

         <div className="flex">
            <div className="w-32 font-bold bg-gray-100 p-1 border-r border-black">Inspector:</div>
            <div className="flex-1 p-1">{general.inspector}</div>
         </div>
      </div>

      {/* The Big Table - Page 1 */}
      <table className="w-full border-collapse border border-black text-xs mb-4">
        <thead>
          <tr>
             <th className="border border-black bg-gray-300 p-1 text-left w-1/4">String Reference</th>
             {strings.map((s, i) => (
               <th key={s.id} className="border border-black bg-gray-300 p-1 text-center w-20">{i + 1}</th>
             ))}
          </tr>
        </thead>
        <tbody>
           {/* Array Section */}
           <tr><LabelCell rowSpan={2} className="align-middle">Array</LabelCell></tr>
           <tr><LabelCell>Module</LabelCell> {strings.map(s => <Cell key={s.id}>{system.moduleModel}</Cell>)}</tr>
           <tr><LabelCell className="bg-white pl-8">Quantity</LabelCell> {strings.map(s => <Cell key={s.id}>{s.quantity}</Cell>)}</tr>

           {/* Params */}
           <tr><LabelCell rowSpan={3} className="align-middle">Array Parameters</LabelCell></tr>
           <tr><LabelCell>Voc (STC)</LabelCell> {strings.map(s => <Cell key={s.id}>{system.vocStc}</Cell>)}</tr>
           <tr><LabelCell>Isc (STC)</LabelCell> {strings.map(s => <Cell key={s.id}>{system.iscStc}</Cell>)}</tr>

           {/* Wiring */}
           <tr><LabelCell rowSpan={4} className="align-middle">String Wiring</LabelCell></tr>
           <tr><LabelCell>Type</LabelCell> {strings.map(s => <Cell key={s.id}>{s.wiringType}</Cell>)}</tr>
           <tr><LabelCell>Phase CSA</LabelCell> {strings.map(s => <Cell key={s.id}>{s.phaseCsa}</Cell>)}</tr>
           <tr><LabelCell>Earth CSA</LabelCell> {strings.map(s => <Cell key={s.id}>{s.earthCsa}</Cell>)}</tr>
           
           {/* Test */}
           <tr><LabelCell rowSpan={4} className="align-middle">String Test</LabelCell></tr>
           <tr><LabelCell>Voc (Test)</LabelCell> {strings.map(s => <Cell key={s.id}>{s.testVoc}</Cell>)}</tr>
           <tr><LabelCell>Isc (Test)</LabelCell> {strings.map(s => <Cell key={s.id}>{s.testIsc}</Cell>)}</tr>
           <tr><LabelCell>Irradiance</LabelCell> {strings.map(s => <Cell key={s.id}>{s.irradiance}</Cell>)}</tr>
        </tbody>
      </table>
      
      <div className="break-before-page"></div>
      
      {/* Page 2 Continuation */}
      <h3 className="text-sm font-bold mb-2 mt-4">Test Report (Continued)</h3>
       <table className="w-full border-collapse border border-black text-xs mb-4">
        <thead>
          <tr>
             <th className="border border-black bg-gray-300 p-1 text-left w-1/4">String Reference</th>
             {strings.map((s, i) => (
               <th key={s.id} className="border border-black bg-gray-300 p-1 text-center w-20">{i + 1}</th>
             ))}
          </tr>
        </thead>
        <tbody>
            <tr><LabelCell>Polarity Check</LabelCell> {strings.map(s => <Cell key={s.id}>{s.polarityCheck ? 'PASS' : 'FAIL'}</Cell>)}</tr>
            
            {/* Insulation */}
            <tr><LabelCell rowSpan={4} className="align-middle">Insulation Resistance</LabelCell></tr>
            <tr><LabelCell>Test Voltage</LabelCell> {strings.map(s => <Cell key={s.id}>{s.insulationTestVoltage}</Cell>)}</tr>
            <tr><LabelCell>Pos - Earth</LabelCell> {strings.map(s => <Cell key={s.id}>{s.insulationPosEarth}</Cell>)}</tr>
            <tr><LabelCell>Neg - Earth</LabelCell> {strings.map(s => <Cell key={s.id}>{s.insulationNegEarth}</Cell>)}</tr>

            <tr><LabelCell>Earth Continuity</LabelCell> {strings.map(s => <Cell key={s.id}>{s.earthContinuity}</Cell>)}</tr>

            {/* Isolator - Mapped to DC Isolator as per standard PV Array report */}
            <tr><LabelCell rowSpan={5} className="align-middle">Array Isolator</LabelCell></tr>
            <tr><LabelCell>Rating (A)</LabelCell> {strings.map(s => <Cell key={s.id}>{system.dcIsolatorRatingA}</Cell>)}</tr>
            <tr><LabelCell>Rating (V)</LabelCell> {strings.map(s => <Cell key={s.id}>{system.dcIsolatorRatingV}</Cell>)}</tr>
            <tr><LabelCell>Location</LabelCell> {strings.map(s => <Cell key={s.id}>{system.dcIsolatorLocation}</Cell>)}</tr>
            <tr><LabelCell>Func Check</LabelCell> {strings.map(s => <Cell key={s.id}>{system.dcIsolatorFuncCheck ? 'PASS' : 'FAIL'}</Cell>)}</tr>

            {/* Inverter */}
            <tr><LabelCell rowSpan={4} className="align-middle">Inverter</LabelCell></tr>
            <tr><LabelCell>Make/Model</LabelCell> {strings.map(s => <Cell key={s.id}>{system.inverterMakeModel}</Cell>)}</tr>
            <tr><LabelCell>Serial No</LabelCell> {strings.map(s => <Cell key={s.id}>{system.inverterSerial}</Cell>)}</tr>
            <tr><LabelCell>Func Check</LabelCell> {strings.map(s => <Cell key={s.id}>{system.inverterFuncCheck ? 'PASS' : 'FAIL'}</Cell>)}</tr>
        </tbody>
      </table>

      <div className="border border-black p-2 h-32 text-xs">
          <div className="font-bold underline mb-1">Comments:</div>
          <div className="whitespace-pre-wrap">{comments}</div>
      </div>

      <div className="mt-4 text-xs text-gray-500 flex justify-between">
        <span>© Greenbridge Renewables</span>
        <span>Page 1 of 1</span>
      </div>
    </div>
  );
};