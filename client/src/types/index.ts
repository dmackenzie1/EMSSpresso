export interface MetricResponse {
  focusIndex: number;
  productivityScore: number;
  readinessScore: number;
  caffeineLoad: number;
  alertVolume: number;
  activeOperators: number;
  pendingBrews: number;
}

export interface ChartResponse {
  productivityVsCaffeine: { caffeine: number; productivity: number }[];
  alertLoad: number[];
  roastEscalation: { roast: string; value: number }[];
  focusTrend: number[];
  throughput: number[];
  readinessTimeline: number[];
}

export interface AlertItem {
  id: number;
  severity: string;
  message: string;
}

export interface PanicResponse {
  title: string;
  recommendation: string;
  status: string;
  estimatedStabilization: string;
}

export interface EspressoResponse {
  dispatchId: string;
  status: string;
  caffeineIncrease: number;
  focusIncrease: number;
  message: string;
}

export interface LiveStat {
  id: string;
  timestamp: string;
  type: string;
  zone: string;
  trend: string;
  value: number;
  message: string;
}

export interface LiveStatsResponse {
  offset: number;
  count: number;
  stats: LiveStat[];
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  name: string;
  quote: string;
}
