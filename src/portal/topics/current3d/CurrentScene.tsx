import { Component, useEffect, useLayoutEffect } from 'react';
import type { ReactNode } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Camera, OrthographicCamera, PMREMGenerator, Scene, WebGLRenderer } from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Apparatus } from './Apparatus';
import type { ApparatusProps } from './Apparatus';

type Props = ApparatusProps & { onFailure: () => void; onReady: () => void };
class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}
// These are mutable Three resources, not React-owned state.
function fitCamera(camera: Camera, width: number, height: number) {
  if (!(camera instanceof OrthographicCamera)) return;
  camera.zoom = Math.min(width / 8.4, height / 6.1);
  camera.lookAt(0, 0.7, 0);
  camera.updateProjectionMatrix();
}
function installEnvironment(scene: Scene, gl: WebGLRenderer, onReady: () => void) {
  const room = new RoomEnvironment();
  const generator = new PMREMGenerator(gl);
  const target = generator.fromScene(room, 0.04, 0.1, 30, { size: 128 });
  scene.environment = target.texture;
  scene.environmentIntensity = 0.4;
  room.dispose();
  generator.dispose();
  const previous = scene.onAfterRender;
  let ready = false;
  scene.onAfterRender = (...args) => {
    previous.apply(scene, args);
    if (!ready) { ready = true; onReady(); }
  };
  return () => { scene.environment = null; scene.onAfterRender = previous; target.dispose(); };
}
function Studio({ onFailure, onReady }: { onFailure: () => void; onReady: () => void }) {
  const { gl, scene, camera, size, invalidate } = useThree();
  useLayoutEffect(() => {
    fitCamera(camera, size.width, size.height);
    invalidate();
  }, [camera, size.width, size.height, invalidate]);
  useEffect(() => {
    const disposeEnvironment = installEnvironment(scene, gl, onReady);
    invalidate();
    const lost = () => onFailure();
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', lost);
    return () => {
      canvas.removeEventListener('webglcontextlost', lost);
      disposeEnvironment();
    };
  }, [gl, scene, invalidate, onFailure, onReady]);
  return null;
}
export default function CurrentScene({ onFailure, onReady, ...props }: Props) {
  const mobile = window.matchMedia('(max-width: 759px)').matches;
  return <SceneBoundary onFailure={onFailure}>
    <Canvas orthographic camera={{ position: [5.8, 6.2, 8], near: 0.1, far: 40 }}
      frameloop="demand" dpr={[1, mobile ? 1.25 : 1.5]} shadows
      gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}
      fallback={<span>Vista 3D no disponible.</span>} aria-label="Aparato tridimensional con pila, interruptor de cuchilla y lámpara">
      <color attach="background" args={['#082e30']} />
      <Studio onFailure={onFailure} onReady={onReady} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[-3, 7, 4]} intensity={1.7} color="#f3e8d3" castShadow
        shadow-mapSize={[mobile ? 512 : 1024, mobile ? 512 : 1024]}
        shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5}
        shadow-normalBias={0.035} shadow-bias={-0.0002} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} /><meshStandardMaterial color="#042123" roughness={0.5} metalness={0.25} />
      </mesh>
      <Apparatus {...props} />
    </Canvas>
  </SceneBoundary>;
}
