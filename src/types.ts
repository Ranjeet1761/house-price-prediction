export interface HouseFeatures {
  crim: number;  // per capita crime rate
  zn: number;    // proportion of residential land zoned for lots > 25,000 sq.ft.
  indus: number; // proportion of non-retail business acres per town
  chas: number;  // Charles River dummy variable (1 if tract bounds river; 0 otherwise)
  nox: number;   // nitrogen oxides concentration (parts per 10 million)
  rm: number;    // average number of rooms per dwelling
  age: number;   // proportion of owner-occupied units built prior to 1940
  dis: number;   // weighted distances to five Boston employment centres
  rad: number;   // index of accessibility to radial highways
  tax: number;   // full-value property-tax rate per $10,000
  ptratio: number; // pupil-teacher ratio by town
  b: number;     // 1000(Bk - 0.63)^2 where Bk is proportion of Black residents
  lstat: number; // percentage of lower status population
}

export interface PredictionResult {
  predictedPrice: number;
  confidence: number;
  featureImportance: Record<string, number>;
  comparablePrice?: number;
}

export interface ModelMetrics {
  name: string;
  r2: number;
  rmse: number;
  mae: number;
  mape: number;
  cvScore: number;
  trainingTime: number;
  color: string;
}

export interface EDASummary {
  totalSamples: number;
  features: number;
  avgPrice: number;
  medianPrice: number;
  minPrice: number;
  maxPrice: number;
  avgRooms: number;
  avgAge: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}
