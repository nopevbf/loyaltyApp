
export interface Customer {
  id: string;
  name: string;
  email: string;
  totalPoints: number; // Kepemilikan Poin
  redeemedPoints: number; // Penukaran Poin
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  lastActivity: string;
  avatar: string;
}

export interface PointFilters {
  redemptionMin: number | '';
  redemptionMax: number | '';
  ownershipMin: number | '';
  ownershipMax: number | '';
}

export interface AIInsight {
  summary: string;
  recommendations: string[];
}
