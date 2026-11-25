import { CatmullRomCurve3, Vector2, Vector3 } from 'three';

export type Point = [number, number, number];
export const metal = {
  brass: { color: '#c7a366', metalness: 0.85, roughness: 0.28 },
  copper: { color: '#bc7248', metalness: 0.9, roughness: 0.24 },
  steel: { color: '#a7b7ad', metalness: 0.9, roughness: 0.26 },
  bakelite: { color: '#131e1b', metalness: 0.12, roughness: 0.28 },
  petrol: { color: '#124744', metalness: 0.45, roughness: 0.38 },
};
export const glassProfile = new CatmullRomCurve3([
  [0.19, 0], [0.22, 0.14], [0.25, 0.32], [0.38, 0.55], [0.53, 0.78],
  [0.61, 1.02], [0.59, 1.25], [0.47, 1.45], [0.27, 1.59], [0, 1.65],
].map(([radius, height]) => new Vector3(radius, height, 0))).getPoints(48).map(p => new Vector2(Math.max(0, p.x), p.y));
export const supplyWire: Point[] = [[-0.12, 0.7, -0.95], [0.12, 0.3, -1.48], [2.45, 0.24, -1.48], [2.55, 0.26, -0.7], [2.48, 0.4, 0]];
export const lampWire: Point[] = [[1.22, 0.4, 0], [1.08, 0.23, 0.75], [0.85, 0.23, 1.5], [-0.65, 0.23, 1.5], [-0.95, 0.4, 1.05]];
export const returnWire: Point[] = [[-2.25, 0.4, 1.05], [-2.85, 0.24, 1.05], [-2.95, 0.24, -0.65], [-2.58, 0.7, -0.95]];
// Conventional-current path includes source and lamp, not consumed particles.
export const currentPath = new CatmullRomCurve3([
  ...supplyWire, [1.85, 1.65, 0], ...lampWire, [-2.25, 0.4, 1.05],
  ...returnWire.slice(1), [-1.35, 0.7, -0.95],
].map(p => new Vector3(...p)), true, 'centripetal');
