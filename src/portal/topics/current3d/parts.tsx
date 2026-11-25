import { useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { CanvasTexture, CatmullRomCurve3, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

import { metal } from './model';
import type { Point } from './model';
export function Block({ size, position, children }: { size: Point; position?: Point; children: ReactNode }) {
  const [width, height, depth] = size;
  const geometry = useMemo(() => new RoundedBoxGeometry(width, height, depth, 3, Math.min(0.065, height / 4)), [width, height, depth]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} position={position} castShadow receiveShadow>{children}</mesh>;
}
export function Cylinder({ radius, height, position, material = 'brass', rotation }: {
  radius: number; height: number; position?: Point; material?: keyof typeof metal; rotation?: Point;
}) {
  return <mesh position={position} rotation={rotation} castShadow receiveShadow>
    <cylinderGeometry args={[radius, radius, height, 40]} /><meshStandardMaterial {...metal[material]} />
  </mesh>;
}
export function Screw({ position }: { position: Point }) {
  return <group position={position}>
    <Cylinder radius={0.105} height={0.045} />
    <mesh position={[0, 0.026, 0]}><boxGeometry args={[0.14, 0.005, 0.025]} /><meshStandardMaterial color="#30291b" roughness={0.8} /></mesh>
  </group>;
}
export function Terminal({ position }: { position: Point }) {
  return <group position={position}>
    <Cylinder radius={0.13} height={0.06} />
    <Cylinder radius={0.075} height={0.16} position={[0, 0.09, 0]} />
    <Cylinder radius={0.115} height={0.07} position={[0, 0.18, 0]} />
    {Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[Math.cos(i * Math.PI / 8) * 0.111, 0.18, Math.sin(i * Math.PI / 8) * 0.111]}>
      <boxGeometry args={[0.012, 0.058, 0.012]} /><meshStandardMaterial {...metal.brass} />
    </mesh>)}
  </group>;
}
export function Wire({ points, radius = 0.045, color = 'copper' }: { points: Point[]; radius?: number; color?: keyof typeof metal }) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map(p => new Vector3(...p)), false, 'centripetal'), [points]);
  return <mesh castShadow><tubeGeometry args={[curve, 64, radius, 8, false]} /><meshStandardMaterial {...metal[color]} /></mesh>;
}
// All markings are locally drawn. No model, font, environment or image requests.
function batteryMarking() {
  const canvas = document.createElement('canvas');
  canvas.width = 768; canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#174c49'; ctx.fillRect(0, 0, 768, 256);
  ctx.strokeStyle = '#a9bdb1'; ctx.lineWidth = 2; ctx.strokeRect(18, 18, 732, 220);
  ctx.fillStyle = '#ece4c8'; ctx.textAlign = 'center';
  ctx.font = '500 55px sans-serif'; ctx.fillText('PILA', 384, 104);
  ctx.font = '32px sans-serif'; ctx.fillText('CORRIENTE CONTINUA', 384, 166);
  ctx.font = '140px sans-serif'; ctx.fillText('−', 76, 174); ctx.fillText('+', 692, 174);
  return new CanvasTexture(canvas);
}
export function Battery() {
  const texture = useMemo(() => batteryMarking(), []);
  useEffect(() => () => texture.dispose(), [texture]);
  return <group position={[-1.35, 0.7, -0.95]}>
    <Cylinder radius={0.46} height={2.05} rotation={[0, 0, Math.PI / 2]} material="petrol" />
    {[-1, 1].map(sign => <group key={sign} position={[sign * 1.025, 0, 0]}>
      <Cylinder radius={0.47} height={0.12} rotation={[0, 0, Math.PI / 2]} />
      <Cylinder radius={0.26} height={0.14} rotation={[0, 0, Math.PI / 2]} material="steel" position={[sign * 0.06, 0, 0]} />
      <Cylinder radius={0.1} height={0.2} rotation={[0, 0, Math.PI / 2]} position={[sign * 0.15, 0, 0]} />
    </group>)}
    <mesh position={[0, 0.18, 0.429]} rotation={[-0.4, 0, 0]}>
      <planeGeometry args={[1.8, 0.53]} /><meshStandardMaterial map={texture} roughness={0.55} metalness={0.15} />
    </mesh>
    {[-0.65, 0.65].map(x => <Block key={x} size={[0.25, 0.18, 0.88]} position={[x, -0.43, 0]}><meshStandardMaterial {...metal.bakelite} /></Block>)}
  </group>;
}
