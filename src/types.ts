export interface ServiceAlert {
  id: string;
  lineName: string;
  status: 'normal' | 'delay' | 'suspended';
  statusText: string;
  details: string;
  affectedSection?: string;
  cause?: string;
  lastUpdated: string;
}

export interface RouteOption {
  id: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  transfers: number;
  trainName: string;
  basicFare: number;
  expressFare: number;
  totalPrice: number;
  segments: {
    from: string;
    to: string;
    type: 'shinkansen' | 'limited_express' | 'rapid' | 'local';
    lineName: string;
    duration: number;
  }[];
}

export interface Station {
  id: string;
  nameJa: string;
  nameEn: string;
  nameKana: string;
  prefecture: string;
  isShinkansenStop: boolean;
}

export interface IcocaCard {
  cardNumber: string;
  balance: number;
  points: number;
  history: {
    date: string;
    type: 'ride' | 'charge' | 'shopping';
    description: string;
    amount: number;
    balance: number;
  }[];
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface StationMapData {
  stationId: string;
  stationName: string;
  floors: {
    level: string;
    title: string;
    facilities: {
      type: 'ticket_gate' | 'ticket_office' | 'toilet' | 'locker' | 'shop' | 'platform';
      name: string;
      x: number; // percentage coordinate 0-100
      y: number; // percentage coordinate 0-100
      description?: string;
    }[];
  }[];
}
