import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Environment,
  ContactShadows,
  Float,
  MeshReflectorMaterial
} from '@react-three/drei'
import * as THREE from 'three'
import Room from './Room'
import DiningTable from './DiningTable'
import Chair from './Chair'
import CeilingLamp from './CeilingLamp'
import WallDecoration from './WallDecoration'
import Plant from './Plant'
import BarCounter from './BarCounter'
import WineShelf from './WineShelf'

export default function RestaurantScene() {
  const lightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    if (lightRef.current) {
      const t = state.clock.elapsedTime
      lightRef.current.intensity = 50 + Math.sin(t * 0.5) * 5
    }
  })

  return (
    <group>
      {/* 环境光 */}
      <ambientLight intensity={0.3} />

      {/* 主灯光 */}
      <pointLight
        ref={lightRef}
        position={[0, 4, 0]}
        intensity={50}
        color="#ffaa77"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* 补充灯光 */}
      <spotLight
        position={[-5, 5, 5]}
        angle={0.5}
        penumbra={1}
        intensity={30}
        color="#e94560"
        castShadow
      />
      <spotLight
        position={[5, 5, -5]}
        angle={0.5}
        penumbra={1}
        intensity={20}
        color="#0f3460"
      />

      {/* 房间 */}
      <Room />

      {/* 地板反射 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#1a1a2e"
          metalness={0.5}
          mirror={0.5}
        />
      </mesh>

      {/* 中央餐桌组 */}
      <group position={[0, 0, 0]}>
        <DiningTable position={[0, 0, 0]} />
        <Chair position={[1.2, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
        <Chair position={[-1.2, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
        <Chair position={[0, 0, 0.8]} rotation={[0, Math.PI, 0]} />
        <Chair position={[0, 0, -0.8]} rotation={[0, 0, 0]} />
      </group>

      {/* 左侧餐桌组 */}
      <group position={[-4, 0, -2]}>
        <DiningTable position={[0, 0, 0]} scale={0.8} />
        <Chair position={[1, 0, 0]} rotation={[0, -Math.PI / 2, 0]} scale={0.8} />
        <Chair position={[-1, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={0.8} />
      </group>

      {/* 右侧餐桌组 */}
      <group position={[4, 0, -2]}>
        <DiningTable position={[0, 0, 0]} scale={0.8} />
        <Chair position={[1, 0, 0]} rotation={[0, -Math.PI / 2, 0]} scale={0.8} />
        <Chair position={[-1, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={0.8} />
      </group>

      {/* 吧台区域 */}
      <BarCounter position={[0, 0, -6]} />
      <WineShelf position={[0, 1.5, -7.8]} />

      {/* 天花板吊灯 */}
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
        <CeilingLamp position={[0, 4.5, 0]} />
      </Float>
      <CeilingLamp position={[-4, 4.5, -2]} scale={0.7} />
      <CeilingLamp position={[4, 4.5, -2]} scale={0.7} />

      {/* 墙壁装饰 */}
      <WallDecoration position={[-7.9, 2, 0]} rotation={[0, Math.PI / 2, 0]} />
      <WallDecoration position={[7.9, 2, 0]} rotation={[0, -Math.PI / 2, 0]} />

      {/* 装饰植物 */}
      <Plant position={[-6, 0, 6]} scale={1.2} />
      <Plant position={[6, 0, 6]} scale={1} />
      <Plant position={[-6, 0, -6]} scale={0.8} />
      <Plant position={[6, 0, -6]} scale={0.9} />

      {/* 接触阴影 */}
      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.4}
        scale={20}
        blur={2}
        far={4}
      />

      {/* 环境贴图 */}
      <Environment preset="night" />
    </group>
  )
}
