export interface Clinic {
  name: string;
  city: string;
  country: string;
  category: string;
  accreditations: string[];
  costRange: string;
  summary: string;
  website?: string;
  citations: string[];
}

export interface AftercareProvider {
  name: string;
  type: string;
  phone?: string;
  email?: string;
  description: string;
  rating?: number;
  website?: string;
  citations: string[];
}

export type ConversationStage =
  | 'initial'
  | 'results'
  | 'askConnect'
  | 'collectingName'
  | 'collectingEmail'
  | 'collectingLocation'
  | 'collectingProcedure'
  | 'collectingConsent'
  | 'summary';

export interface LeadData {
  name: string;
  email: string;
  location: string;
  procedure: string;
  consent: boolean;
  leadId: string;
}
