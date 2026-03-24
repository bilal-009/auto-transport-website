// Approximate coordinates for major US cities (lat, lng)
interface CityCoord {
  lat: number;
  lng: number;
  state: string;
}

export const cityDatabase: Record<string, CityCoord> = {
  // Northeast
  "new york": { lat: 40.7128, lng: -74.006, state: "NY" },
  "new york city": { lat: 40.7128, lng: -74.006, state: "NY" },
  "nyc": { lat: 40.7128, lng: -74.006, state: "NY" },
  "manhattan": { lat: 40.7831, lng: -73.9712, state: "NY" },
  "brooklyn": { lat: 40.6782, lng: -73.9442, state: "NY" },
  "queens": { lat: 40.7282, lng: -73.7949, state: "NY" },
  "bronx": { lat: 40.8448, lng: -73.8648, state: "NY" },
  "buffalo": { lat: 42.8864, lng: -78.8784, state: "NY" },
  "albany": { lat: 42.6526, lng: -73.7562, state: "NY" },
  "rochester": { lat: 43.1566, lng: -77.6088, state: "NY" },
  "boston": { lat: 42.3601, lng: -71.0589, state: "MA" },
  "philadelphia": { lat: 39.9526, lng: -75.1652, state: "PA" },
  "pittsburgh": { lat: 40.4406, lng: -79.9959, state: "PA" },
  "newark": { lat: 40.7357, lng: -74.1724, state: "NJ" },
  "jersey city": { lat: 40.7178, lng: -74.0431, state: "NJ" },
  "hartford": { lat: 41.7658, lng: -72.6734, state: "CT" },
  "providence": { lat: 41.824, lng: -71.4128, state: "RI" },
  "portland me": { lat: 43.6591, lng: -70.2568, state: "ME" },
  "burlington": { lat: 44.4759, lng: -73.2121, state: "VT" },

  // Southeast
  "miami": { lat: 25.7617, lng: -80.1918, state: "FL" },
  "orlando": { lat: 28.5383, lng: -81.3792, state: "FL" },
  "tampa": { lat: 27.9506, lng: -82.4572, state: "FL" },
  "jacksonville": { lat: 30.3322, lng: -81.6557, state: "FL" },
  "fort lauderdale": { lat: 26.1224, lng: -80.1373, state: "FL" },
  "west palm beach": { lat: 26.7153, lng: -80.0534, state: "FL" },
  "tallahassee": { lat: 30.4383, lng: -84.2807, state: "FL" },
  "atlanta": { lat: 33.749, lng: -84.388, state: "GA" },
  "savannah": { lat: 32.0809, lng: -81.0912, state: "GA" },
  "charlotte": { lat: 35.2271, lng: -80.8431, state: "NC" },
  "raleigh": { lat: 35.7796, lng: -78.6382, state: "NC" },
  "charleston": { lat: 32.7765, lng: -79.9311, state: "SC" },
  "columbia": { lat: 34.0007, lng: -81.0348, state: "SC" },
  "nashville": { lat: 36.1627, lng: -86.7816, state: "TN" },
  "memphis": { lat: 35.1495, lng: -90.049, state: "TN" },
  "knoxville": { lat: 35.9606, lng: -83.9207, state: "TN" },
  "richmond": { lat: 37.5407, lng: -77.436, state: "VA" },
  "virginia beach": { lat: 36.8529, lng: -75.978, state: "VA" },
  "norfolk": { lat: 36.8508, lng: -76.2859, state: "VA" },
  "washington dc": { lat: 38.9072, lng: -77.0369, state: "DC" },
  "washington": { lat: 38.9072, lng: -77.0369, state: "DC" },
  "dc": { lat: 38.9072, lng: -77.0369, state: "DC" },
  "baltimore": { lat: 39.2904, lng: -76.6122, state: "MD" },
  "new orleans": { lat: 29.9511, lng: -90.0715, state: "LA" },
  "baton rouge": { lat: 30.4515, lng: -91.1871, state: "LA" },
  "birmingham": { lat: 33.5207, lng: -86.8025, state: "AL" },
  "mobile": { lat: 30.6954, lng: -88.0399, state: "AL" },
  "jackson": { lat: 32.2988, lng: -90.1848, state: "MS" },
  "little rock": { lat: 34.7465, lng: -92.2896, state: "AR" },

  // Midwest
  "chicago": { lat: 41.8781, lng: -87.6298, state: "IL" },
  "springfield il": { lat: 39.7817, lng: -89.6501, state: "IL" },
  "detroit": { lat: 42.3314, lng: -83.0458, state: "MI" },
  "grand rapids": { lat: 42.9634, lng: -85.6681, state: "MI" },
  "cleveland": { lat: 41.4993, lng: -81.6944, state: "OH" },
  "columbus": { lat: 39.9612, lng: -82.9988, state: "OH" },
  "cincinnati": { lat: 39.1031, lng: -84.512, state: "OH" },
  "indianapolis": { lat: 39.7684, lng: -86.1581, state: "IN" },
  "milwaukee": { lat: 43.0389, lng: -87.9065, state: "WI" },
  "madison": { lat: 43.0731, lng: -89.4012, state: "WI" },
  "minneapolis": { lat: 44.9778, lng: -93.265, state: "MN" },
  "st paul": { lat: 44.9537, lng: -93.09, state: "MN" },
  "st louis": { lat: 38.627, lng: -90.1994, state: "MO" },
  "kansas city": { lat: 39.0997, lng: -94.5786, state: "MO" },
  "des moines": { lat: 41.5868, lng: -93.625, state: "IA" },
  "omaha": { lat: 41.2565, lng: -95.9345, state: "NE" },
  "fargo": { lat: 46.8772, lng: -96.7898, state: "ND" },
  "sioux falls": { lat: 43.5446, lng: -96.7311, state: "SD" },

  // Southwest
  "dallas": { lat: 32.7767, lng: -96.797, state: "TX" },
  "houston": { lat: 29.7604, lng: -95.3698, state: "TX" },
  "san antonio": { lat: 29.4241, lng: -98.4936, state: "TX" },
  "austin": { lat: 30.2672, lng: -97.7431, state: "TX" },
  "fort worth": { lat: 32.7555, lng: -97.3308, state: "TX" },
  "el paso": { lat: 31.7619, lng: -106.485, state: "TX" },
  "phoenix": { lat: 33.4484, lng: -112.074, state: "AZ" },
  "tucson": { lat: 32.2226, lng: -110.9747, state: "AZ" },
  "scottsdale": { lat: 33.4942, lng: -111.9261, state: "AZ" },
  "albuquerque": { lat: 35.0844, lng: -106.6504, state: "NM" },
  "santa fe": { lat: 35.687, lng: -105.9378, state: "NM" },
  "las vegas": { lat: 36.1699, lng: -115.1398, state: "NV" },
  "reno": { lat: 39.5296, lng: -119.8138, state: "NV" },
  "oklahoma city": { lat: 35.4676, lng: -97.5164, state: "OK" },
  "tulsa": { lat: 36.154, lng: -95.9928, state: "OK" },

  // West Coast
  "los angeles": { lat: 34.0522, lng: -118.2437, state: "CA" },
  "la": { lat: 34.0522, lng: -118.2437, state: "CA" },
  "san francisco": { lat: 37.7749, lng: -122.4194, state: "CA" },
  "sf": { lat: 37.7749, lng: -122.4194, state: "CA" },
  "san diego": { lat: 32.7157, lng: -117.1611, state: "CA" },
  "san jose": { lat: 37.3382, lng: -121.8863, state: "CA" },
  "sacramento": { lat: 38.5816, lng: -121.4944, state: "CA" },
  "fresno": { lat: 36.7378, lng: -119.7871, state: "CA" },
  "long beach": { lat: 33.7701, lng: -118.1937, state: "CA" },
  "oakland": { lat: 37.8044, lng: -122.2712, state: "CA" },
  "bakersfield": { lat: 35.3733, lng: -119.0187, state: "CA" },
  "seattle": { lat: 47.6062, lng: -122.3321, state: "WA" },
  "spokane": { lat: 47.6588, lng: -117.426, state: "WA" },
  "tacoma": { lat: 47.2529, lng: -122.4443, state: "WA" },
  "portland": { lat: 45.5051, lng: -122.675, state: "OR" },
  "eugene": { lat: 44.0521, lng: -123.0868, state: "OR" },

  // Mountain
  "denver": { lat: 39.7392, lng: -104.9903, state: "CO" },
  "colorado springs": { lat: 38.8339, lng: -104.8214, state: "CO" },
  "boulder": { lat: 40.015, lng: -105.2705, state: "CO" },
  "salt lake city": { lat: 40.7608, lng: -111.891, state: "UT" },
  "boise": { lat: 43.615, lng: -116.2023, state: "ID" },
  "billings": { lat: 45.7833, lng: -108.5007, state: "MT" },
  "cheyenne": { lat: 41.14, lng: -104.8202, state: "WY" },

  // Hawaii & Alaska
  "honolulu": { lat: 21.3069, lng: -157.8583, state: "HI" },
  "anchorage": { lat: 61.2181, lng: -149.9003, state: "AK" },
};

// State abbreviation to coordinates (center of state)
export const stateCoordinates: Record<string, { lat: number; lng: number }> = {
  "AL": { lat: 32.3182, lng: -86.9023 },
  "AK": { lat: 64.2008, lng: -152.4937 },
  "AZ": { lat: 34.0489, lng: -111.0937 },
  "AR": { lat: 35.2010, lng: -91.8318 },
  "CA": { lat: 36.7783, lng: -119.4179 },
  "CO": { lat: 39.5501, lng: -105.7821 },
  "CT": { lat: 41.6032, lng: -73.0877 },
  "DE": { lat: 38.9108, lng: -75.5277 },
  "FL": { lat: 27.6648, lng: -81.5158 },
  "GA": { lat: 32.1656, lng: -82.9001 },
  "HI": { lat: 19.8968, lng: -155.5828 },
  "ID": { lat: 44.0682, lng: -114.7420 },
  "IL": { lat: 40.6331, lng: -89.3985 },
  "IN": { lat: 40.2672, lng: -86.1349 },
  "IA": { lat: 41.8780, lng: -93.0977 },
  "KS": { lat: 39.0119, lng: -98.4842 },
  "KY": { lat: 37.8393, lng: -84.2700 },
  "LA": { lat: 30.9843, lng: -91.9623 },
  "ME": { lat: 45.2538, lng: -69.4455 },
  "MD": { lat: 39.0458, lng: -76.6413 },
  "MA": { lat: 42.4072, lng: -71.3824 },
  "MI": { lat: 44.3148, lng: -85.6024 },
  "MN": { lat: 46.7296, lng: -94.6859 },
  "MS": { lat: 32.3547, lng: -89.3985 },
  "MO": { lat: 37.9643, lng: -91.8318 },
  "MT": { lat: 46.8797, lng: -110.3626 },
  "NE": { lat: 41.4925, lng: -99.9018 },
  "NV": { lat: 38.8026, lng: -116.4194 },
  "NH": { lat: 43.1939, lng: -71.5724 },
  "NJ": { lat: 40.0583, lng: -74.4057 },
  "NM": { lat: 34.5199, lng: -105.8701 },
  "NY": { lat: 40.7128, lng: -74.0060 },
  "NC": { lat: 35.7596, lng: -79.0193 },
  "ND": { lat: 47.5515, lng: -101.0020 },
  "OH": { lat: 40.4173, lng: -82.9071 },
  "OK": { lat: 35.0078, lng: -97.0929 },
  "OR": { lat: 43.8041, lng: -120.5542 },
  "PA": { lat: 41.2033, lng: -77.1945 },
  "RI": { lat: 41.5801, lng: -71.4774 },
  "SC": { lat: 33.8361, lng: -81.1637 },
  "SD": { lat: 43.9695, lng: -99.9018 },
  "TN": { lat: 35.5175, lng: -86.5804 },
  "TX": { lat: 31.9686, lng: -99.9018 },
  "UT": { lat: 39.3210, lng: -111.0937 },
  "VT": { lat: 44.5588, lng: -72.5778 },
  "VA": { lat: 37.4316, lng: -78.6569 },
  "WA": { lat: 47.7511, lng: -120.7401 },
  "WV": { lat: 38.5976, lng: -80.4549 },
  "WI": { lat: 43.7844, lng: -88.7879 },
  "WY": { lat: 43.0760, lng: -107.2903 },
  "DC": { lat: 38.9072, lng: -77.0369 },
};

/**
 * Calculate distance between two points using Haversine formula
 * Returns distance in miles
 */
export function calculateDistance(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R = 3959; // Earth's radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

/**
 * Lookup coordinates for a city/state/zip input
 * Returns { lat, lng } or null if not found
 */
export function lookupLocation(input: string): { lat: number; lng: number; label: string } | null {
  const normalized = input.trim().toLowerCase();

  // Check direct city match
  if (cityDatabase[normalized]) {
    const city = cityDatabase[normalized];
    return { lat: city.lat, lng: city.lng, label: `${input}, ${city.state}` };
  }

  // Check "city, state" format
  const parts = normalized.split(",").map(s => s.trim());
  if (parts.length === 2) {
    const cityName = parts[0];
    const stateCode = parts[1].toUpperCase();

    if (cityDatabase[cityName]) {
      return { lat: cityDatabase[cityName].lat, lng: cityDatabase[cityName].lng, label: input };
    }

    // Try with state qualifier
    const withState = `${cityName} ${stateCode.toLowerCase()}`;
    if (cityDatabase[withState]) {
      return { lat: cityDatabase[withState].lat, lng: cityDatabase[withState].lng, label: input };
    }

    // Fallback to state center
    if (stateCoordinates[stateCode]) {
      return { lat: stateCoordinates[stateCode].lat, lng: stateCoordinates[stateCode].lng, label: input };
    }
  }

  // Check state abbreviation
  const upperInput = normalized.toUpperCase();
  if (stateCoordinates[upperInput]) {
    return { lat: stateCoordinates[upperInput].lat, lng: stateCoordinates[upperInput].lng, label: input };
  }

  // Check ZIP code (approximate by region)
  if (/^\d{5}$/.test(normalized)) {
    return estimateFromZip(normalized);
  }

  // Fuzzy match: check if input contains a known city name
  for (const [cityName, coords] of Object.entries(cityDatabase)) {
    if (normalized.includes(cityName) || cityName.includes(normalized)) {
      return { lat: coords.lat, lng: coords.lng, label: `${cityName}, ${coords.state}` };
    }
  }

  return null;
}

/**
 * Estimate coordinates from ZIP code prefix
 */
function estimateFromZip(zip: string): { lat: number; lng: number; label: string } {
  const prefix = parseInt(zip.substring(0, 3));

  // ZIP code prefix regions (approximate)
  const zipRegions: { range: [number, number]; state: string }[] = [
    { range: [0, 9], state: "CT" },
    { range: [10, 14], state: "NY" },
    { range: [15, 19], state: "PA" },
    { range: [20, 20], state: "DC" },
    { range: [21, 21], state: "MD" },
    { range: [22, 24], state: "VA" },
    { range: [25, 26], state: "WV" },
    { range: [27, 28], state: "NC" },
    { range: [29, 29], state: "SC" },
    { range: [30, 31], state: "GA" },
    { range: [32, 34], state: "FL" },
    { range: [35, 36], state: "AL" },
    { range: [37, 38], state: "TN" },
    { range: [39, 39], state: "MS" },
    { range: [40, 42], state: "KY" },
    { range: [43, 45], state: "OH" },
    { range: [46, 47], state: "IN" },
    { range: [48, 49], state: "MI" },
    { range: [50, 52], state: "IA" },
    { range: [53, 54], state: "WI" },
    { range: [55, 56], state: "MN" },
    { range: [57, 57], state: "SD" },
    { range: [58, 58], state: "ND" },
    { range: [59, 59], state: "MT" },
    { range: [60, 62], state: "IL" },
    { range: [63, 65], state: "MO" },
    { range: [66, 67], state: "KS" },
    { range: [68, 69], state: "NE" },
    { range: [70, 71], state: "LA" },
    { range: [72, 72], state: "AR" },
    { range: [73, 74], state: "OK" },
    { range: [75, 79], state: "TX" },
    { range: [80, 81], state: "CO" },
    { range: [82, 83], state: "WY" },
    { range: [84, 84], state: "UT" },
    { range: [85, 86], state: "AZ" },
    { range: [87, 88], state: "NM" },
    { range: [89, 89], state: "NV" },
    { range: [90, 96], state: "CA" },
    { range: [97, 97], state: "OR" },
    { range: [98, 99], state: "WA" },
  ];

  for (const region of zipRegions) {
    if (prefix >= region.range[0] && prefix <= region.range[1]) {
      const coords = stateCoordinates[region.state];
      if (coords) {
        return { lat: coords.lat, lng: coords.lng, label: `ZIP ${zip} (${region.state})` };
      }
    }
  }

  // Default to center of US
  return { lat: 39.8283, lng: -98.5795, label: `ZIP ${zip}` };
}
