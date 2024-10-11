interface Coordinates {
  lat: string;
  lon: string;
}

export const getDistanceInMiles = (
  point1: Coordinates,
  point2: Coordinates,
): number => {
  const toRadians = (degrees: number): number => degrees * (Math.PI / 180);

  const lat1 = parseFloat(point1.lat);
  const lon1 = parseFloat(point1.lon);
  const lat2 = parseFloat(point2.lat);
  const lon2 = parseFloat(point2.lon);

  const R = 3958.8;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};
