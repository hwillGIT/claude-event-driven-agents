// Underwriting BI Metrics Model
//
// Maps real financial KPIs to visual states in each metaphor domain.
// Each metric defines thresholds, scoring bands, and how it manifests
// visually in each of the 6 underwriting metaphors.

/**
 * Core underwriting metrics with industry-standard thresholds.
 * Sources: OCC Comptroller's Handbook, SBA 7(a) guidelines, Fannie Mae.
 */
export const METRICS = {
  qualificationScore: {
    name: 'Qualification Score',
    unit: 'points',
    range: [0, 100],
    bands: [
      { label: 'Decline', range: [0, 40], color: 'critical', action: 'auto-decline' },
      { label: 'Referred', range: [40, 60], color: 'warning', action: 'manual-review' },
      { label: 'Conditional', range: [60, 80], color: 'caution', action: 'conditional-approve' },
      { label: 'Approved', range: [80, 100], color: 'good', action: 'auto-approve' },
    ],
    weight: 1.0,
  },

  creditScore: {
    name: 'Credit Score (FICO)',
    unit: 'points',
    range: [300, 850],
    bands: [
      { label: 'Poor', range: [300, 580], color: 'critical' },
      { label: 'Fair', range: [580, 640], color: 'warning' },
      { label: 'Good', range: [640, 700], color: 'caution' },
      { label: 'Very Good', range: [700, 740], color: 'good' },
      { label: 'Excellent', range: [740, 850], color: 'excellent' },
    ],
    weight: 0.25,
  },

  dti: {
    name: 'Debt-to-Income Ratio',
    unit: '%',
    range: [0, 100],
    target: 43,
    direction: 'lower-is-better',
    bands: [
      { label: 'Excellent', range: [0, 28], color: 'excellent' },
      { label: 'Good', range: [28, 36], color: 'good' },
      { label: 'Acceptable', range: [36, 43], color: 'caution' },
      { label: 'High', range: [43, 50], color: 'warning' },
      { label: 'Excessive', range: [50, 100], color: 'critical' },
    ],
    weight: 0.20,
  },

  ltv: {
    name: 'Loan-to-Value Ratio',
    unit: '%',
    range: [0, 120],
    target: 80,
    direction: 'lower-is-better',
    bands: [
      { label: 'Conservative', range: [0, 60], color: 'excellent' },
      { label: 'Standard', range: [60, 80], color: 'good' },
      { label: 'High', range: [80, 90], color: 'caution' },
      { label: 'Very High', range: [90, 100], color: 'warning' },
      { label: 'Underwater', range: [100, 120], color: 'critical' },
    ],
    weight: 0.15,
  },

  dscr: {
    name: 'Debt Service Coverage Ratio',
    unit: 'x',
    range: [0, 5],
    target: 1.25,
    direction: 'higher-is-better',
    bands: [
      { label: 'Default Risk', range: [0, 1.0], color: 'critical' },
      { label: 'Tight', range: [1.0, 1.25], color: 'warning' },
      { label: 'Adequate', range: [1.25, 1.5], color: 'caution' },
      { label: 'Strong', range: [1.5, 2.0], color: 'good' },
      { label: 'Excellent', range: [2.0, 5.0], color: 'excellent' },
    ],
    weight: 0.20,
  },

  timeInBusiness: {
    name: 'Time in Business',
    unit: 'years',
    range: [0, 50],
    target: 2,
    direction: 'higher-is-better',
    bands: [
      { label: 'Startup', range: [0, 1], color: 'critical' },
      { label: 'Early', range: [1, 2], color: 'warning' },
      { label: 'Established', range: [2, 5], color: 'good' },
      { label: 'Mature', range: [5, 50], color: 'excellent' },
    ],
    weight: 0.10,
  },

  revenueGrowth: {
    name: 'Revenue Growth (YoY)',
    unit: '%',
    range: [-50, 200],
    direction: 'higher-is-better',
    bands: [
      { label: 'Declining', range: [-50, 0], color: 'critical' },
      { label: 'Flat', range: [0, 5], color: 'warning' },
      { label: 'Growing', range: [5, 20], color: 'good' },
      { label: 'High Growth', range: [20, 200], color: 'excellent' },
    ],
    weight: 0.05,
  },

  cashRunway: {
    name: 'Cash Runway',
    unit: 'months',
    range: [0, 36],
    target: 6,
    direction: 'higher-is-better',
    bands: [
      { label: 'Critical', range: [0, 2], color: 'critical' },
      { label: 'Tight', range: [2, 4], color: 'warning' },
      { label: 'Adequate', range: [4, 6], color: 'caution' },
      { label: 'Comfortable', range: [6, 12], color: 'good' },
      { label: 'Strong', range: [12, 36], color: 'excellent' },
    ],
    weight: 0.05,
  },
};

/**
 * How each metric manifests visually in each metaphor.
 * Maps metric → metaphor → visual state.
 */
export const VISUAL_MAPPINGS = {
  qualificationScore: {
    'underwriting-canal':  { element: 'water-level', property: 'z-height', desc: 'Water rises in the current lock chamber' },
    'underwriting-assay':  { element: 'balance-scale', property: 'tilt-angle', desc: 'Scale tilts toward approved or declined' },
    'underwriting-medical':{ element: 'vital-signs-monitor', property: 'waveform-amplitude', desc: 'Heart rhythm strength on the monitor' },
    'underwriting-greenhouse':{ element: 'growth-ruler', property: 'indicator-height', desc: 'Growth measurement marker position' },
    'underwriting-vault':  { element: 'combination-dial', property: 'rotation', desc: 'Dial turns toward the unlock position' },
    'underwriting-fortress':{ element: 'flag', property: 'color', desc: 'Banner color: green/yellow/red' },
  },

  creditScore: {
    'underwriting-canal':  { element: 'lock-gate', property: 'open-state', desc: 'First gate opens or stays shut' },
    'underwriting-assay':  { element: 'touchstone', property: 'streak-brightness', desc: 'Gold streak on touchstone — brighter = purer' },
    'underwriting-medical':{ element: 'blood-pressure-cuff', property: 'gauge-reading', desc: 'Gauge needle position' },
    'underwriting-greenhouse':{ element: 'root-inspection', property: 'root-density', desc: 'How dense the root ball is' },
    'underwriting-vault':  { element: 'risk-weights', property: 'weight-on-pan', desc: 'Weight placed on the risk side of the balance' },
    'underwriting-fortress':{ element: 'outer-wall', property: 'wall-thickness', desc: 'Thicker walls = stronger credit' },
  },

  dti: {
    'underwriting-canal':  { element: 'sluice-valve', property: 'openness', desc: 'How open the valve is — restricted flow = high DTI' },
    'underwriting-assay':  { element: 'acid-bottles', property: 'reaction-color', desc: 'Acid test result color — green pass, red fail' },
    'underwriting-medical':{ element: 'blood-pressure-cuff', property: 'pressure-reading', desc: 'Blood pressure number — higher = more stressed' },
    'underwriting-greenhouse':{ element: 'watering-schedule', property: 'frequency', desc: 'How often watering is needed — more = thirstier plant' },
    'underwriting-vault':  { element: 'risk-weights', property: 'dti-weight-size', desc: 'Size of the DTI weight on the scale' },
    'underwriting-fortress':{ element: 'moat', property: 'water-depth', desc: 'Moat depth — shallow moat = weak protection' },
  },

  dscr: {
    'underwriting-canal':  { element: 'level-gauge', property: 'reading', desc: 'Gauge reading in the current chamber' },
    'underwriting-assay':  { element: 'reference-weights', property: 'weight-match', desc: 'Whether the sample balances the reference' },
    'underwriting-medical':{ element: 'vital-signs-monitor', property: 'heart-rate', desc: 'Steady strong rhythm vs erratic weak one' },
    'underwriting-greenhouse':{ element: 'greenhouse-thermometer', property: 'temperature', desc: 'Whether conditions are in the growth zone' },
    'underwriting-vault':  { element: 'precision-balance', property: 'tilt', desc: 'Whether income side outweighs debt side' },
    'underwriting-fortress':{ element: 'foundation', property: 'depth', desc: 'Foundation depth below ground level' },
  },
};

/**
 * Underwriting pipeline stages with gate criteria.
 * Each stage maps to a lock chamber (canal), exam station (medical), etc.
 */
export const PIPELINE_STAGES = [
  {
    stage: 1,
    name: 'Application Intake',
    gate: 'Complete documentation',
    metrics: [],
    canalElement: 'lock-chamber-1',
    medicalElement: 'reception-desk',
    assayElement: 'specimen-tray',
  },
  {
    stage: 2,
    name: 'Pre-Qualification',
    gate: 'Minimum credit score (580), time in business (1yr)',
    metrics: ['creditScore', 'timeInBusiness'],
    canalElement: 'lock-chamber-2',
    medicalElement: 'triage-tags',
    assayElement: 'touchstone',
  },
  {
    stage: 3,
    name: 'Financial Analysis',
    gate: 'DTI < 50%, DSCR > 1.0, positive cash flow',
    metrics: ['dti', 'dscr', 'cashRunway', 'revenueGrowth'],
    canalElement: 'lock-chamber-3',
    medicalElement: 'vital-signs-monitor',
    assayElement: 'balance-scale',
  },
  {
    stage: 4,
    name: 'Collateral & Risk',
    gate: 'LTV < 90%, collateral verified, risk score acceptable',
    metrics: ['ltv', 'qualificationScore'],
    canalElement: 'lock-chamber-4',
    medicalElement: 'x-ray-lightbox',
    assayElement: 'acid-bottles',
  },
  {
    stage: 5,
    name: 'Decision',
    gate: 'Qualification score > 60 (conditional) or > 80 (approved)',
    metrics: ['qualificationScore'],
    canalElement: 'lock-chamber-5',
    medicalElement: 'prescription-pad',
    assayElement: 'hallmark-punch',
  },
];

/**
 * Semantic color system for BI.
 * These are separate from the style palette — they encode meaning.
 */
export const BI_COLORS = {
  excellent: { dark: '#22c55e', light: '#16a34a', label: 'Excellent' },
  good:      { dark: '#4ade80', light: '#22c55e', label: 'Good' },
  caution:   { dark: '#facc15', light: '#ca8a04', label: 'Caution' },
  warning:   { dark: '#f97316', light: '#ea580c', label: 'Warning' },
  critical:  { dark: '#ef4444', light: '#dc2626', label: 'Critical' },
};

/**
 * Score one metric against its bands.
 * Returns the band label, color, and normalized position (0-1).
 */
export function scoreMetric(metricKey, value) {
  const metric = METRICS[metricKey];
  if (!metric) return null;

  const [min, max] = metric.range;
  const normalized = Math.max(0, Math.min(1, (value - min) / (max - min)));

  for (const band of metric.bands) {
    if (value >= band.range[0] && value < band.range[1]) {
      return {
        metric: metric.name,
        value,
        unit: metric.unit,
        band: band.label,
        color: band.color,
        normalized,
        action: band.action,
      };
    }
  }

  const lastBand = metric.bands[metric.bands.length - 1];
  return { metric: metric.name, value, unit: metric.unit, band: lastBand.label, color: lastBand.color, normalized };
}

/**
 * Score a full application across all metrics.
 * Returns a dashboard-ready object with per-metric scores and an overall rating.
 */
export function scoreApplication(application) {
  const scores = {};
  let weightedSum = 0;
  let totalWeight = 0;

  for (const [key, metric] of Object.entries(METRICS)) {
    if (application[key] !== undefined) {
      const result = scoreMetric(key, application[key]);
      scores[key] = result;

      // Weighted contribution to overall score
      const bandIndex = metric.bands.findIndex(b => b.label === result.band);
      const bandScore = ((bandIndex + 0.5) / metric.bands.length) * 100;
      weightedSum += bandScore * metric.weight;
      totalWeight += metric.weight;
    }
  }

  const overall = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
  const overallResult = scoreMetric('qualificationScore', overall);

  return {
    scores,
    overall: { score: overall, ...overallResult },
    stage: determineStage(scores),
    timestamp: new Date().toISOString(),
  };
}

/**
 * Determine which pipeline stage the application has reached.
 */
function determineStage(scores) {
  for (let i = PIPELINE_STAGES.length - 1; i >= 0; i--) {
    const stage = PIPELINE_STAGES[i];
    const metricsPass = stage.metrics.every(m => {
      const score = scores[m];
      return score && score.color !== 'critical';
    });
    if (metricsPass || stage.metrics.length === 0) {
      return { current: stage.stage, name: stage.name, gate: stage.gate };
    }
  }
  return { current: 1, name: 'Application Intake', gate: 'Complete documentation' };
}

/**
 * Example: score a sample business application
 */
export const SAMPLE_APPLICATION = {
  creditScore: 695,
  dti: 38,
  ltv: 72,
  dscr: 1.45,
  timeInBusiness: 4,
  revenueGrowth: 12,
  cashRunway: 8,
};
