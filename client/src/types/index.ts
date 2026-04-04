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
