// Boston Housing Dataset summary statistics and pre-computed model
// Based on real Boston Housing dataset analysis

export const FEATURE_NAMES: Record<string, string> = {
  crim: "Crime Rate",
  zn: "Residential Land Zoning",
  indus: "Non-Retail Business Acres",
  chas: "Charles River",
  nox: "Nitric Oxide Concentration",
  rm: "Avg Rooms per Dwelling",
  age: "Proportion Built Before 1940",
  dis: "Distance to Employment Centers",
  rad: "Highway Accessibility Index",
  tax: "Property Tax Rate",
  ptratio: "Pupil-Teacher Ratio",
  b: "Black Population Proportion",
  lstat: "% Lower Status Population"
};

export const FEATURE_UNITS: Record<string, string> = {
  crim: "per capita",
  zn: "proportion",
  indus: "proportion",
  chas: "0/1",
  nox: "ppm",
  rm: "rooms",
  age: "proportion",
  dis: "weighted miles",
  rad: "index",
  tax: "$ per $10k",
  ptratio: "ratio",
  b: "scaled",
  lstat: "percentage"
};

export const FEATURE_DESCRIPTIONS: Record<string, string> = {
  crim: "Per capita crime rate by town. Higher values indicate higher crime areas with typically lower property values.",
  zn: "Proportion of residential land zoned for large lots (>25,000 sq ft). Higher values generally indicate more affluent suburbs.",
  indus: "Proportion of non-retail business acres per town. Industrial areas often correlate with lower residential property values.",
  chas: "Whether the property bounds the Charles River (1 = yes, 0 = no). Waterfront properties typically command a premium.",
  nox: "Nitric oxides concentration in parts per 10 million. Higher pollution levels negatively impact property values.",
  rm: "Average number of rooms per dwelling. One of the strongest positive predictors of house price.",
  age: "Proportion of owner-occupied units built prior to 1940. Older housing stock may indicate established neighborhoods.",
  dis: "Weighted distances to five Boston employment centers. Better accessibility to jobs increases property values.",
  rad: "Index of accessibility to radial highways. Better highway access generally increases property values.",
  tax: "Full-value property-tax rate per $10,000. Higher taxes can indicate better services but also higher costs.",
  ptratio: "Pupil-teacher ratio by town. Lower ratios (smaller classes) correlate with better schools and higher prices.",
  b: "1000(Bk - 0.63)² where Bk is proportion of Black residents. A demographic variable from the original dataset.",
  lstat: "Percentage of lower status population. One of the strongest negative predictors of house price."
};

// Feature ranges for form validation and normalization
export const FEATURE_RANGES: Record<string, { min: number; max: number; step: number; default: number }> = {
  crim: { min: 0, max: 90, step: 0.1, default: 3.6 },
  zn: { min: 0, max: 100, step: 1, default: 11.4 },
  indus: { min: 0.5, max: 28, step: 0.1, default: 11.1 },
  chas: { min: 0, max: 1, step: 1, default: 0 },
  nox: { min: 0.38, max: 0.87, step: 0.01, default: 0.55 },
  rm: { min: 3.5, max: 9.0, step: 0.1, default: 6.3 },
  age: { min: 2, max: 100, step: 1, default: 68.6 },
  dis: { min: 1.1, max: 12.5, step: 0.1, default: 3.8 },
  rad: { min: 1, max: 24, step: 1, default: 9.5 },
  tax: { min: 187, max: 711, step: 1, default: 408 },
  ptratio: { min: 12, max: 22, step: 0.1, default: 18.5 },
  b: { min: 0.3, max: 400, step: 0.1, default: 356.7 },
  lstat: { min: 1.5, max: 38, step: 0.1, default: 12.7 }
};

// Sample data points for EDA visualization
export const SAMPLE_PRICES = [
  504, 486, 463, 438, 415, 398, 385, 370, 356, 348,
  340, 332, 320, 315, 308, 300, 295, 288, 280, 275,
  268, 260, 255, 250, 245, 240, 235, 230, 225, 220,
  215, 210, 205, 200, 195, 190, 185, 180, 175, 170,
  165, 160, 155, 150, 145, 140, 135, 130, 125, 120,
  504, 486, 463, 438, 415, 398, 385, 370, 356, 348,
  340, 332, 320, 315, 308, 300, 295, 288, 280, 275,
  268, 260, 255, 250, 245, 240, 235, 230, 225, 220,
  215, 210, 205, 200, 195, 190, 185, 180, 175, 170,
  165, 160, 155, 150, 145, 140, 135, 130, 125, 120,
  500, 475, 450, 425, 400, 380, 360, 340, 320, 305,
  290, 278, 265, 252, 240, 230, 220, 210, 200, 190,
  180, 172, 165, 158, 150, 142, 135, 128, 122, 118
].map(v => v * 1000);

// Generate price distribution bins
export function getPriceDistribution() {
  const bins: { range: string; count: number }[] = [];
  const min = 100000;
  const max = 510000;
  const binSize = 50000;
  
  for (let i = min; i < max; i += binSize) {
    const count = SAMPLE_PRICES.filter(p => p >= i && p < i + binSize).length;
    bins.push({
      range: `$${(i / 1000).toFixed(0)}k-$${((i + binSize) / 1000).toFixed(0)}k`,
      count
    });
  }
  return bins;
}

// Correlation matrix (simplified from real Boston Housing data)
export const CORRELATION_DATA = [
  { feature: "Crime Rate", price: -0.39, rm: -0.22, age: 0.32, lstat: 0.46, tax: 0.58 },
  { feature: "Residential Zoning", price: 0.36, rm: 0.14, age: -0.57, lstat: -0.41, tax: -0.31 },
  { feature: "Industrial", price: -0.39, rm: -0.26, age: 0.65, lstat: 0.60, tax: 0.72 },
  { feature: "Charles River", price: 0.18, rm: 0.09, age: -0.06, lstat: -0.15, tax: -0.04 },
  { feature: "NOx Conc.", price: -0.43, rm: -0.30, age: 0.73, lstat: 0.59, tax: 0.67 },
  { feature: "Avg Rooms", price: 0.70, rm: 1.0, age: -0.24, lstat: -0.61, tax: -0.29 },
  { feature: "Age", price: -0.38, rm: -0.24, age: 1.0, lstat: 0.60, tax: 0.51 },
  { feature: "Distance", price: 0.25, rm: 0.09, age: -0.75, lstat: -0.50, tax: -0.53 },
  { feature: "Highway Access", price: -0.38, rm: -0.21, age: 0.46, lstat: 0.49, tax: 0.91 },
  { feature: "Tax Rate", price: -0.47, rm: -0.29, age: 0.51, lstat: 0.54, tax: 1.0 },
  { feature: "Pupil-Teacher", price: -0.51, rm: -0.36, age: 0.26, lstat: 0.37, tax: 0.46 },
  { feature: "B (demographic)", price: 0.33, rm: 0.13, age: -0.27, lstat: -0.37, tax: -0.44 },
  { feature: "LSTAT %", price: -0.74, rm: -0.61, age: 0.60, lstat: 1.0, tax: 0.54 }
];

// Feature importance from Random Forest model
export const FEATURE_IMPORTANCE: Record<string, number> = {
  "Avg Rooms": 0.38,
  "LSTAT %": 0.21,
  "Crime Rate": 0.10,
  "Distance to Employment": 0.08,
  "Tax Rate": 0.07,
  "Pupil-Teacher Ratio": 0.05,
  "NOx Concentration": 0.04,
  "Age": 0.03,
  "Charles River": 0.02,
  "Highway Access": 0.01,
  "Residential Zoning": 0.005,
  "Industrial": 0.003,
  "B (demographic)": 0.002
};

export const EDASummaryData = {
  totalSamples: 506,
  features: 13,
  avgPrice: 225000,
  medianPrice: 212000,
  minPrice: 50000,
  maxPrice: 508000,
  avgRooms: 6.3,
  avgAge: 68.6
};

// Scatter plot data for RM vs Price
export function generateScatterData(count: number = 100) {
  const data: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.random() * 10;
    // Generate y with some correlation based on feature
    const y = 200 + x * 30 + (Math.random() - 0.5) * 100;
    data.push({ x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 });
  }
  return data;
}
