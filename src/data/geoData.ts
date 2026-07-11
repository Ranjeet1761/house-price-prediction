// Simulated Boston-area house price data with real neighborhood coordinates
export interface GeoProperty {
  id: number;
  lat: number;
  lng: number;
  price: number;
  rooms: number;
  age: number;
  sqft: number;
  neighborhood: string;
  address: string;
  crimeLevel: 'Low' | 'Medium' | 'High';
  schoolRating: number; // 1-10
}

export const BOSTON_NEIGHBORHOODS = [
  { name: 'Back Bay', lat: 42.350, lng: -71.080, priceBase: 420 },
  { name: 'Beacon Hill', lat: 42.358, lng: -71.068, priceBase: 480 },
  { name: 'South End', lat: 42.342, lng: -71.070, priceBase: 380 },
  { name: 'North End', lat: 42.365, lng: -71.054, priceBase: 410 },
  { name: 'Charlestown', lat: 42.378, lng: -71.060, priceBase: 350 },
  { name: 'Dorchester', lat: 42.305, lng: -71.060, priceBase: 280 },
  { name: 'Roxbury', lat: 42.315, lng: -71.085, priceBase: 260 },
  { name: 'Jamaica Plain', lat: 42.315, lng: -71.115, priceBase: 340 },
  { name: 'Cambridge', lat: 42.373, lng: -71.110, priceBase: 450 },
  { name: 'Somerville', lat: 42.387, lng: -71.100, priceBase: 320 },
  { name: 'Brookline', lat: 42.332, lng: -71.120, priceBase: 400 },
  { name: 'Newton', lat: 42.337, lng: -71.209, priceBase: 390 },
  { name: 'Allston', lat: 42.352, lng: -71.131, priceBase: 300 },
  { name: 'Brighton', lat: 42.348, lng: -71.156, priceBase: 310 },
  { name: 'East Boston', lat: 42.375, lng: -71.039, priceBase: 290 },
  { name: 'South Boston', lat: 42.336, lng: -71.047, priceBase: 360 },
  { name: 'Fenway', lat: 42.342, lng: -71.094, priceBase: 330 },
  { name: 'Hyde Park', lat: 42.255, lng: -71.120, priceBase: 250 },
  { name: 'Mattapan', lat: 42.273, lng: -71.084, priceBase: 230 },
  { name: 'Roslindale', lat: 42.287, lng: -71.130, priceBase: 270 },
];

export function generateBostonProperties(): GeoProperty[] {
  const properties: GeoProperty[] = [];
  let id = 1;

  BOSTON_NEIGHBORHOODS.forEach((hood) => {
    const numProperties = 8 + Math.floor(Math.random() * 12);
    
    for (let i = 0; i < numProperties; i++) {
      const latOffset = (Math.random() - 0.5) * 0.025;
      const lngOffset = (Math.random() - 0.5) * 0.025;
      const variation = 0.85 + Math.random() * 0.3;
      const price = Math.round(hood.priceBase * variation) * 1000;
      const rooms = 3.5 + Math.random() * 4.5;
      const age = 10 + Math.random() * 90;
      const sqft = 800 + Math.random() * 2500;
      const schoolRating = Math.round((3 + Math.random() * 7) * 10) / 10;
      const crimeRand = Math.random();
      const crimeLevel = crimeRand < 0.3 ? 'Low' : crimeRand < 0.7 ? 'Medium' : 'High';

      properties.push({
        id: id++,
        lat: hood.lat + latOffset,
        lng: hood.lng + lngOffset,
        price,
        rooms: Math.round(rooms * 10) / 10,
        age: Math.round(age),
        sqft: Math.round(sqft),
        neighborhood: hood.name,
        address: `${100 + Math.floor(Math.random() * 900)} ${['Main', 'Oak', 'Elm', 'Park', 'Cedar', 'Maple', 'Pine', 'Walnut'][Math.floor(Math.random() * 8)]} St`,
        crimeLevel,
        schoolRating,
      });
    }
  });

  return properties;
}

export const BOSTON_PROPERTIES = generateBostonProperties();

// Price by neighborhood aggregates
export function getNeighborhoodAverages() {
  const hoodMap = new Map<string, { totalPrice: number; count: number; totalRooms: number; totalSqft: number }>();
  
  BOSTON_PROPERTIES.forEach(p => {
    const existing = hoodMap.get(p.neighborhood) || { totalPrice: 0, count: 0, totalRooms: 0, totalSqft: 0 };
    existing.totalPrice += p.price;
    existing.count += 1;
    existing.totalRooms += p.rooms;
    existing.totalSqft += p.sqft;
    hoodMap.set(p.neighborhood, existing);
  });

  return BOSTON_NEIGHBORHOODS.map(hood => {
    const d = hoodMap.get(hood.name);
    return {
      name: hood.name,
      lat: hood.lat,
      lng: hood.lng,
      avgPrice: d ? Math.round(d.totalPrice / d.count) : 0,
      propertyCount: d?.count || 0,
      avgRooms: d ? Math.round((d.totalRooms / d.count) * 10) / 10 : 0,
      avgSqft: d ? Math.round(d.totalSqft / d.count) : 0,
    };
  });
}
