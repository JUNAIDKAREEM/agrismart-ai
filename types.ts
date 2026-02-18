
export enum SoilType {
  CLAY = 'Clay',
  SANDY = 'Sandy',
  LOAMY = 'Loamy',
  BLACK = 'Black',
  RED = 'Red'
}

export enum Season {
  SUMMER = 'Summer',
  WINTER = 'Winter',
  MONSOON = 'Monsoon'
}

export interface MarketPrice {
  crop: string;
  price: string;
  unit: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
}

export interface Recommendation {
  cropName: string;
  explanation: string;
  profitPotential: string;
  requirements: string[];
}

export interface DiseaseAnalysis {
  name: string;
  confidence: number;
  treatment: string;
  prevention: string;
}

export type ViewState = 'landing' | 'login' | 'register' | 'dashboard' | 'crop-rec' | 'disease-det' | 'weather' | 'market';
