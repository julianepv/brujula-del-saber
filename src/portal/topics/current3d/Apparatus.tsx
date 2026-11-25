import { useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CatmullRomCurve3, Group, MeshStandardMaterial, PointLight, Vector3 } from 'three';
import { Battery, Block, Cylinder, Screw, Terminal, Wire } from './parts';
import { currentPath, glassProfile, lampWire, metal, returnWire, supplyWire } from './model';

export interface ApparatusProps {
  closed: boolean;
  showCurrent: boolean;
  running: boolean;
  immediate: boolean;
  active: boolean;
}
const up = new Vector3(0, 1, 0);
const filamentPoints: [number, number, number][] = Array.from({ length: 90 }, (_, i) => {
  const t = i / 89;
  return [-0.28 + t * 0.56, 1.16 + Math.sin(t * Math.PI * 14) * 0.045, Math.cos(t * Math.PI * 14) * 0.035];
});
const supportLeft: [number, number, number][] = [[-0.09, 0.2, 0], [-0.12, 0.65, 0], [-0.28, 1.16, 0]];
const supportRight: [number, number, number][] = [[0.09, 0.2, 0], [0.12, 0.65, 0], [0.28, 1.16, 0]];

const filamentCurve = new CatmullRomCurve3(filamentPoints.map(p => new Vector3(...p)));

function Lamp({ filament, light }: { filament: RefObject<MeshStandardMaterial | null>; light: RefObject<PointLight | null> }) {
  return <group position={[1.85, 0.22, 0]}>
    <Cylinder radius={0.8} height={0.15} material="bakelite" />
    <Cylinder radius={0.47} height={0.18} position={[0, 0.13, 0]} material="bakelite" />
    <Cylinder radius={0.31} height={0.45} position={[0, 0.4, 0]} material="bakelite" />
    <Cylinder radius={0.3} height={0.22} position={[0, 0.64, 0]} />
    {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[0, 0.55 + i * 0.036, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <torusGeometry args={[0.301, 0.02, 6, 40]} /><meshStandardMaterial {...metal.brass} />
    </mesh>)}
    {[-0.63, 0.63].map(x => <Terminal key={x} position={[x, 0.13, 0]} />)}
    {[-0.5, 0.5].map(x => <Screw key={x} position={[x, 0.09, 0.46]} />)}
    <group position={[0, 0.73, 0]}>
      <Cylinder radius={0.085} height={0.64} position={[0, 0.35, 0]} material="steel" />
      <Wire points={supportLeft} radius={0.013} color="steel" />
      <Wire points={supportRight} radius={0.013} color="steel" />
      <mesh>
        <tubeGeometry args={[filamentCurve, 100, 0.012, 6, false]} />
        <meshStandardMaterial ref={filament} color="#6f5140" emissive="#ffae3d" emissiveIntensity={0} toneMapped={false} roughness={0.65} />
      </mesh>
      <mesh>
        <latheGeometry args={[glassProfile, 48]} />
        <meshPhysicalMaterial color="#ffffff" transmission={1} opacity={1} thickness={0.015} roughness={0.025} ior={1.46} envMapIntensity={0.4} />
      </mesh>
      <pointLight ref={light} position={[0, 1.08, 0]} color="#ffad43" intensity={0} distance={5.5} decay={2} />
    </group>
  </group>;
}

export function Apparatus({ closed, showCurrent, running, immediate, active }: ApparatusProps) {
  const blade = useRef<Group>(null);
  const filament = useRef<MeshStandardMaterial>(null);
  const light = useRef<PointLight>(null);
  const markers = useRef<(Group | null)[]>([]);
  const transition = useRef({ from: 1.02, to: 1.02, started: -Infinity });
  const phase = useRef(0);
  const invalidate = useThree(state => state.invalidate);
  useLayoutEffect(() => {
    const to = closed ? 0 : 1.02;
    transition.current = { from: blade.current?.rotation.z ?? to, to, started: immediate || !active ? -Infinity : performance.now() };
    invalidate();
  }, [closed, immediate, active, invalidate]);

  useFrame((_, delta) => {
    const motion = transition.current;
    const t = Math.min(1, (performance.now() - motion.started) / 180);
    // Cubic ease-out, finite and interruptible from the blade's current angle.
    const angle = motion.from + (motion.to - motion.from) * (1 - Math.pow(1 - t, 3));
    if (blade.current) blade.current.rotation.z = angle;
    // Light only after contact; opening breaks contact and extinguishes immediately.
    const lit = closed && angle < 0.018;
    if (filament.current) filament.current.emissiveIntensity = lit ? 7 : 0;
    if (light.current) light.current.intensity = lit ? 9 : 0;
    if (running) phase.current = (phase.current + Math.min(delta, 0.05) / 7.2) % 1;
    markers.current.forEach((marker, index) => {
      if (!marker) return;
      const at = (phase.current + index / 12) % 1;
      marker.position.copy(currentPath.getPointAt(at));
      marker.position.y += 0.09;
      marker.quaternion.setFromUnitVectors(up, currentPath.getTangentAt(at).normalize());
    });
    if (active && (t < 1 || running)) invalidate();
  });

  return <group>
    <Block size={[6.7, 0.22, 4.15]} position={[0, 0, 0]}><meshStandardMaterial {...metal.petrol} /></Block>
    {[[-3.12, -1.83], [3.12, -1.83], [-3.12, 1.83], [3.12, 1.83]].map(([x, z]) => <Screw key={`${x}:${z}`} position={[x, 0.125, z]} />)}
    <Battery />
    <Wire points={supplyWire} /><Wire points={lampWire} /><Wire points={returnWire} />
    <group position={[-1.6, 0.23, 1.05]}>
      <Block size={[1.88, 0.2, 0.72]}><meshStandardMaterial {...metal.bakelite} /></Block>
      {[-0.65, 0.65].map(x => <group key={x} position={[x, 0.1, 0]}>
        <Cylinder radius={0.14} height={0.06} />
        <Block size={[0.16, 0.34, 0.18]} position={[0, 0.13, 0]}><meshStandardMaterial {...metal.brass} /></Block>
        <Screw position={[0, 0.31, 0]} />
      </group>)}
      {[-0.74, 0.74].map(x => <Screw key={x} position={[x, 0.115, 0.24]} />)}
      <group ref={blade} position={[-0.65, 0.29, 0]} rotation={[0, 0, 1.02]}>
        <Block size={[1.36, 0.08, 0.16]} position={[0.66, 0, 0]}><meshStandardMaterial {...metal.brass} /></Block>
        <Block size={[0.48, 0.18, 0.24]} position={[1.47, 0, 0]}><meshStandardMaterial {...metal.bakelite} /></Block>
      </group>
    </group>
    <Lamp filament={filament} light={light} />
    <group visible={showCurrent && closed}>
      {Array.from({ length: 12 }, (_, index) => <group key={index} ref={node => { markers.current[index] = node; }}>
        <mesh><coneGeometry args={[0.065, 0.18, 8]} /><meshBasicMaterial color="#ffe1a0" /></mesh>
      </group>)}
    </group>
  </group>;
}
