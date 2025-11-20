export interface GeneralInfo {
  reference: string;
  date: string;
  siteAddress: string;
  description: string;
  testInstruments: string;
  inspector: string;
  verificationType: 'initial' | 'periodic';
}

export interface SystemDetails {
  // Module (Shared)
  moduleModel: string;
  vocStc: string;
  iscStc: string;
  // DC Isolator
  dcIsolatorRatingA: string;
  dcIsolatorRatingV: string;
  dcIsolatorLocation: string;
  dcIsolatorFuncCheck: boolean;
  // AC Isolator
  acIsolatorRatingA: string;
  acIsolatorRatingV: string;
  acIsolatorLocation: string;
  acIsolatorFuncCheck: boolean;
  // Inverter (Shared)
  inverterMakeModel: string;
  inverterSerial: string;
  inverterFuncCheck: boolean;
}

export interface StringData {
  id: string;
  name: string;
  // Page 1 - Specifics
  quantity: string;
  wiringType: string;
  phaseCsa: string;
  earthCsa: string;
  testVoc: string;
  testIsc: string;
  irradiance: string;
  // Page 2 - Specifics
  polarityCheck: boolean; // Pass/Fail
  insulationTestVoltage: string;
  insulationPosEarth: string;
  insulationNegEarth: string;
  earthContinuity: string;
}

export interface AppState {
  general: GeneralInfo;
  system: SystemDetails;
  strings: StringData[];
  comments: string;
}

export const INITIAL_SYSTEM: SystemDetails = {
  moduleModel: '',
  vocStc: '',
  iscStc: '',
  dcIsolatorRatingA: '',
  dcIsolatorRatingV: '',
  dcIsolatorLocation: '',
  dcIsolatorFuncCheck: false,
  acIsolatorRatingA: '',
  acIsolatorRatingV: '',
  acIsolatorLocation: '',
  acIsolatorFuncCheck: false,
  inverterMakeModel: '',
  inverterSerial: '',
  inverterFuncCheck: false,
};

export const INITIAL_STRING: StringData = {
  id: '',
  name: 'String 1',
  quantity: '',
  wiringType: '',
  phaseCsa: '',
  earthCsa: '',
  testVoc: '',
  testIsc: '',
  irradiance: '',
  polarityCheck: false,
  insulationTestVoltage: '',
  insulationPosEarth: '',
  insulationNegEarth: '',
  earthContinuity: '',
};