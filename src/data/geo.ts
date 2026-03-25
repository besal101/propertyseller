// UAE country outline (simplified ~20 points)
export const UAE_POLYGON: [number, number][] = [
  [51.27, 24.02],
  [51.59, 23.28],
  [52.5, 22.94],
  [53.6, 22.62],
  [54.44, 22.62],
  [55.0, 23.0],
  [55.2, 23.63],
  [55.47, 23.94],
  [55.8, 24.24],
  [55.97, 24.46],
  [56.15, 24.74],
  [56.28, 24.95],
  [56.38, 25.21],
  [56.26, 25.71],
  [56.08, 26.06],
  [55.8, 25.85],
  [55.52, 25.63],
  [55.3, 25.26],
  [55.17, 25.59],
  [55.0, 25.21],
  [54.97, 24.87],
  [54.75, 24.58],
  [54.5, 24.39],
  [54.0, 24.07],
  [53.1, 24.07],
  [52.0, 24.16],
  [51.58, 24.25],
  [51.27, 24.02],
];

// Al Hudayriyat Island outline
export const HUDAYRIYAT_POLYGON: [number, number][] = [
  [54.382, 24.421],
  [54.38, 24.428],
  [54.383, 24.434],
  [54.388, 24.439],
  [54.395, 24.442],
  [54.405, 24.444],
  [54.415, 24.443],
  [54.423, 24.439],
  [54.428, 24.433],
  [54.43, 24.426],
  [54.428, 24.42],
  [54.423, 24.416],
  [54.415, 24.413],
  [54.405, 24.412],
  [54.395, 24.414],
  [54.387, 24.417],
  [54.382, 24.421],
];

// Reem Island outline (simplified)
export const REEM_ISLAND_POLYGON: [number, number][] = [
  [54.385, 24.495],
  [54.383, 24.502],
  [54.387, 24.51],
  [54.395, 24.515],
  [54.405, 24.517],
  [54.413, 24.514],
  [54.418, 24.508],
  [54.419, 24.5],
  [54.416, 24.493],
  [54.409, 24.488],
  [54.4, 24.486],
  [54.392, 24.488],
  [54.385, 24.495],
];

// Saadiyat Island outline (simplified)
export const SAADIYAT_POLYGON: [number, number][] = [
  [54.405, 24.52],
  [54.408, 24.53],
  [54.418, 24.54],
  [54.435, 24.545],
  [54.455, 24.543],
  [54.47, 24.537],
  [54.478, 24.528],
  [54.475, 24.52],
  [54.462, 24.515],
  [54.445, 24.513],
  [54.425, 24.514],
  [54.412, 24.516],
  [54.405, 24.52],
];

// Yas Island outline (simplified)
export const YAS_ISLAND_POLYGON: [number, number][] = [
  [54.47, 24.48],
  [54.468, 24.49],
  [54.472, 24.5],
  [54.482, 24.508],
  [54.498, 24.51],
  [54.51, 24.505],
  [54.515, 24.496],
  [54.513, 24.485],
  [54.505, 24.478],
  [54.492, 24.475],
  [54.478, 24.476],
  [54.47, 24.48],
];

// Abu Dhabi main island outline (very simplified)
export const ABU_DHABI_ISLAND_POLYGON: [number, number][] = [
  [54.295, 24.44],
  [54.29, 24.455],
  [54.3, 24.475],
  [54.32, 24.488],
  [54.345, 24.495],
  [54.37, 24.498],
  [54.395, 24.495],
  [54.41, 24.488],
  [54.425, 24.478],
  [54.432, 24.465],
  [54.435, 24.45],
  [54.428, 24.44],
  [54.415, 24.435],
  [54.395, 24.432],
  [54.37, 24.43],
  [54.34, 24.432],
  [54.315, 24.435],
  [54.295, 24.44],
];

// Developments for the city stage
export interface Development {
  id: string;
  name: string;
  nameAr?: string;
  center: [number, number];
  polygon: [number, number][];
  color: string;
  description: string;
  available: boolean;
}

export const DEVELOPMENTS: Development[] = [
  {
    id: "hudayriyat",
    name: "Al Hudayriyat Island",
    nameAr: "الحديريات",
    center: [54.405, 24.428],
    polygon: HUDAYRIYAT_POLYGON,
    color: "#8BC34A",
    description: "A world-class leisure destination with premium residences",
    available: true,
  },
  {
    id: "reem",
    name: "Reem Island",
    center: [54.4, 24.502],
    polygon: REEM_ISLAND_POLYGON,
    color: "#4FC3F7",
    description: "Urban waterfront living in the heart of Abu Dhabi",
    available: false,
  },
  {
    id: "saadiyat",
    name: "Saadiyat Island",
    center: [54.44, 24.53],
    polygon: SAADIYAT_POLYGON,
    color: "#FFB74D",
    description: "Cultural district with world-class museums and beaches",
    available: false,
  },
  {
    id: "yas",
    name: "Yas Island",
    center: [54.49, 24.493],
    polygon: YAS_ISLAND_POLYGON,
    color: "#E57373",
    description: "Entertainment capital with theme parks and motorsport",
    available: false,
  },
];

// Abu Dhabi region view config
export const ABU_DHABI_CENTER: [number, number] = [54.42, 24.47];
export const ABU_DHABI_ZOOM = 11.5;

// UAE center for globe view
export const UAE_CENTER: [number, number] = [54.5, 24.0];

// Hudayriyat masterplan center
export const MASTERPLAN_CENTER: [number, number] = [54.41, 24.428];
