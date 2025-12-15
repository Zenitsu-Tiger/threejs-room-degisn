import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CeilingLampProps {
  position?: [number, number, number]
  scale?: number
}

export default function CeilingLamp({
  position = [0, 0, 0],
  scale = 1
}: CeilingLampProps) {
  const glowRef = useRef<THREE.Mesh>(null)
  const lightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (glowRef.current) {
      const material = glowRef.current.material as THREE.MeshStandardMaterial
      material.emissiveIntensity = 0.5 + Math.sin(t * 2) * 0.1
    }
    if (lightRef.current) {
      lightRef.current.intensity = 30 + Math.sin(t * 2) * 5
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* 天花板安装座 */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        <meshStandardMaterial color="#2d3436" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* 吊绳/链条 */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.5, 8]} />
        <meshStandardMaterial color="#b8860b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* 灯罩支架 */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[0.25, 0.015, 8, 32]} />
        <meshStandardMaterial color="#b8860b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* 主灯罩 */}
      <mesh position={[0, -0.1, 0]} castShadow>
        <coneGeometry args={[0.35, 0.4, 32, 1, true]} />
        <meshStandardMaterial
          color="#1a1a2e"
          side={THREE.DoubleSide}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* 灯罩内部 */}
      <mesh position={[0, -0.1, 0]}>
        <coneGeometry args={[0.34, 0.38, 32, 1, true]} />
        <meshStandardMaterial
          color="#ffaa77"
          side={THREE.BackSide}
          emissive="#ffaa77"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* 发光球 */}
      <mesh ref={glowRef} position={[0, -0.15, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial
          color="#fff5e6"
          emissive="#ffaa77"
          emissiveIntensity={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* 灯光 */}
      <pointLight
        ref={lightRef}
        position={[0, -0.2, 0]}
        intensity={30}
        color="#ffaa77"
        distance={8}
        decay={2}
        castShadow
        shadow-mapSize={[512, 512]}
      />

      {/* 装饰吊坠 */}
      {[0, 120, 240].map((angle, i) => (
        <group key={i} rotation={[0, (angle * Math.PI) / 180, 0]}>
          <mesh position={[0.25, -0.3, 0]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial
              color="#e94560"
              emissive="#e94560"
              emissiveIntensity={0.5}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0.25, -0.2, 0]}>
            <cylinderGeometry args={[0.003, 0.003, 0.1, 4]} />
            <meshStandardMaterial color="#b8860b" metalness={0.9} />
          </mesh>
        </group>
      ))}

      {/* 边缘装饰环 */}
      <mesh position={[0, -0.28, 0]}>
        <torusGeometry args={[0.35, 0.01, 8, 32]} />
        <meshStandardMaterial color="#b8860b" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}
