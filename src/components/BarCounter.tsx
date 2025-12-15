import { useMemo } from 'react'
import * as THREE from 'three'

interface BarCounterProps {
  position?: [number, number, number]
}

export default function BarCounter({ position = [0, 0, 0] }: BarCounterProps) {
  const woodMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#3d2914',
    roughness: 0.4,
    metalness: 0.1
  }), [])

  const marbleMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2d3436',
    roughness: 0.2,
    metalness: 0.4
  }), [])

  const metalMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#b8860b',
    roughness: 0.2,
    metalness: 0.9
  }), [])

  const glassMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.3,
    roughness: 0,
    metalness: 0,
    transmission: 0.9,
    thickness: 0.5
  }), [])

  return (
    <group position={position}>
      {/* 吧台主体 */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow material={woodMaterial}>
        <boxGeometry args={[5, 1, 0.8]} />
      </mesh>

      {/* 吧台台面 */}
      <mesh position={[0, 1.02, 0]} castShadow material={marbleMaterial}>
        <boxGeometry args={[5.2, 0.05, 0.9]} />
      </mesh>

      {/* 台面边缘装饰 */}
      <mesh position={[0, 1.02, 0.45]} material={metalMaterial}>
        <boxGeometry args={[5.2, 0.03, 0.02]} />
      </mesh>
      <mesh position={[0, 1.02, -0.45]} material={metalMaterial}>
        <boxGeometry args={[5.2, 0.03, 0.02]} />
      </mesh>

      {/* 脚踏杆 */}
      <mesh position={[0, 0.2, 0.5]} rotation={[0, 0, Math.PI / 2]} material={metalMaterial}>
        <cylinderGeometry args={[0.03, 0.03, 5, 16]} />
      </mesh>

      {/* 吧台凳 */}
      {[-1.8, -0.6, 0.6, 1.8].map((x, i) => (
        <group key={i} position={[x, 0, 1.2]}>
          {/* 凳面 */}
          <mesh position={[0, 0.75, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.18, 0.08, 24]} />
            <meshStandardMaterial color="#8b0000" roughness={0.4} />
          </mesh>

          {/* 凳腿 */}
          <mesh position={[0, 0.4, 0]} castShadow material={metalMaterial}>
            <cylinderGeometry args={[0.03, 0.05, 0.7, 12]} />
          </mesh>

          {/* 脚踏环 */}
          <mesh position={[0, 0.25, 0]} material={metalMaterial}>
            <torusGeometry args={[0.12, 0.015, 8, 16]} />
          </mesh>

          {/* 底座 */}
          <mesh position={[0, 0.02, 0]} castShadow material={metalMaterial}>
            <cylinderGeometry args={[0.18, 0.2, 0.04, 24]} />
          </mesh>
        </group>
      ))}

      {/* 吧台装饰 - 酒杯 */}
      {[-2, -1, 0, 1, 2].map((x, i) => (
        <group key={i} position={[x, 1.05, -0.2]}>
          {/* 酒杯底座 */}
          <mesh material={glassMaterial}>
            <cylinderGeometry args={[0.04, 0.05, 0.01, 16]} />
          </mesh>
          {/* 杯脚 */}
          <mesh position={[0, 0.05, 0]} material={glassMaterial}>
            <cylinderGeometry args={[0.008, 0.008, 0.1, 8]} />
          </mesh>
          {/* 杯身 */}
          <mesh position={[0, 0.15, 0]} material={glassMaterial}>
            <cylinderGeometry args={[0.04, 0.02, 0.12, 16, 1, true]} />
          </mesh>
        </group>
      ))}

      {/* 装饰品 - 餐巾架 */}
      <group position={[2.2, 1.05, 0]}>
        <mesh material={metalMaterial}>
          <boxGeometry args={[0.15, 0.15, 0.05]} />
        </mesh>
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[0, i * 0.02, 0]}>
            <boxGeometry args={[0.12, 0.01, 0.03]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        ))}
      </group>

      {/* 小灯 */}
      {[-1.5, 1.5].map((x, i) => (
        <group key={i} position={[x, 1.05, 0.2]}>
          <mesh>
            <cylinderGeometry args={[0.05, 0.05, 0.15, 16]} />
            <meshStandardMaterial
              color="#ffaa77"
              emissive="#ffaa77"
              emissiveIntensity={0.5}
              transparent
              opacity={0.8}
            />
          </mesh>
          <pointLight position={[0, 0.1, 0]} intensity={5} color="#ffaa77" distance={2} />
        </group>
      ))}
    </group>
  )
}
