import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface WallDecorationProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

export default function WallDecoration({
  position = [0, 0, 0],
  rotation = [0, 0, 0]
}: WallDecorationProps) {
  const frameRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (frameRef.current) {
      const t = state.clock.elapsedTime
      frameRef.current.rotation.y = Math.sin(t * 0.3) * 0.02
    }
  })

  return (
    <group position={position} rotation={rotation} ref={frameRef}>
      {/* 大型艺术画框 */}
      <group position={[0, 0, 0]}>
        {/* 画框外框 */}
        <mesh castShadow>
          <boxGeometry args={[2, 1.5, 0.08]} />
          <meshStandardMaterial color="#b8860b" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* 画框内框 */}
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[1.8, 1.3, 0.05]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.3} roughness={0.6} />
        </mesh>

        {/* 抽象艺术内容 */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[1.7, 1.2]} />
          <meshStandardMaterial color="#16213e" />
        </mesh>

        {/* 艺术装饰元素 */}
        <mesh position={[-0.3, 0.2, 0.06]}>
          <circleGeometry args={[0.25, 32]} />
          <meshStandardMaterial
            color="#e94560"
            emissive="#e94560"
            emissiveIntensity={0.2}
          />
        </mesh>

        <mesh position={[0.2, -0.1, 0.06]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial
            color="#0f3460"
            emissive="#0f3460"
            emissiveIntensity={0.2}
          />
        </mesh>

        <mesh position={[0.4, 0.3, 0.06]}>
          <circleGeometry args={[0.1, 32]} />
          <meshStandardMaterial
            color="#ffaa77"
            emissive="#ffaa77"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* 装饰线条 */}
        <mesh position={[0, 0.4, 0.06]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[1, 0.02, 0.01]} />
          <meshStandardMaterial color="#b8860b" metalness={0.8} />
        </mesh>

        <mesh position={[-0.2, -0.3, 0.06]} rotation={[0, 0, -Math.PI / 8]}>
          <boxGeometry args={[0.8, 0.015, 0.01]} />
          <meshStandardMaterial color="#b8860b" metalness={0.8} />
        </mesh>
      </group>

      {/* 壁灯 */}
      <group position={[0, -1.2, 0.1]}>
        {/* 灯座 */}
        <mesh>
          <boxGeometry args={[0.15, 0.15, 0.1]} />
          <meshStandardMaterial color="#b8860b" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* 灯臂 */}
        <mesh position={[0, -0.1, 0.08]} rotation={[Math.PI / 4, 0, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.15, 8]} />
          <meshStandardMaterial color="#b8860b" metalness={0.9} />
        </mesh>

        {/* 灯罩 */}
        <mesh position={[0, -0.2, 0.15]}>
          <coneGeometry args={[0.1, 0.15, 16, 1, true]} />
          <meshStandardMaterial
            color="#1a1a2e"
            side={THREE.DoubleSide}
            metalness={0.2}
            roughness={0.8}
          />
        </mesh>

        {/* 灯光 */}
        <pointLight
          position={[0, -0.2, 0.15]}
          intensity={15}
          color="#ffaa77"
          distance={3}
        />

        <mesh position={[0, -0.18, 0.15]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial
            color="#fff5e6"
            emissive="#ffaa77"
            emissiveIntensity={1}
          />
        </mesh>
      </group>
    </group>
  )
}
