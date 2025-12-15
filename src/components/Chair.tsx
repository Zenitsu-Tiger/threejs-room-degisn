import { useMemo } from 'react'
import * as THREE from 'three'

interface ChairProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

export default function Chair({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1
}: ChairProps) {
  const leatherMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#8b0000',
    roughness: 0.4,
    metalness: 0.1
  }), [])

  const metalMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#b8860b',
    roughness: 0.2,
    metalness: 0.9
  }), [])

  const woodMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#4a3728',
    roughness: 0.5,
    metalness: 0
  }), [])

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* 座垫 */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow material={leatherMaterial}>
        <boxGeometry args={[0.45, 0.08, 0.4]} />
      </mesh>

      {/* 座垫边缘圆角 */}
      <mesh position={[0.2, 0.45, 0]} castShadow material={leatherMaterial}>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 16]} />
      </mesh>
      <mesh position={[-0.2, 0.45, 0]} castShadow material={leatherMaterial}>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 16]} />
      </mesh>

      {/* 椅背 */}
      <mesh position={[0, 0.75, -0.18]} castShadow receiveShadow material={leatherMaterial}>
        <boxGeometry args={[0.45, 0.5, 0.06]} />
      </mesh>

      {/* 椅背装饰线 */}
      <mesh position={[0, 0.85, -0.16]} material={metalMaterial}>
        <boxGeometry args={[0.35, 0.02, 0.02]} />
      </mesh>
      <mesh position={[0, 0.65, -0.16]} material={metalMaterial}>
        <boxGeometry args={[0.35, 0.02, 0.02]} />
      </mesh>

      {/* 前腿 */}
      <mesh position={[0.18, 0.22, 0.15]} castShadow material={woodMaterial}>
        <cylinderGeometry args={[0.02, 0.025, 0.44, 12]} />
      </mesh>
      <mesh position={[-0.18, 0.22, 0.15]} castShadow material={woodMaterial}>
        <cylinderGeometry args={[0.02, 0.025, 0.44, 12]} />
      </mesh>

      {/* 后腿（延伸到椅背） */}
      <mesh position={[0.18, 0.5, -0.15]} castShadow material={woodMaterial}>
        <cylinderGeometry args={[0.02, 0.025, 1, 12]} />
      </mesh>
      <mesh position={[-0.18, 0.5, -0.15]} castShadow material={woodMaterial}>
        <cylinderGeometry args={[0.02, 0.025, 1, 12]} />
      </mesh>

      {/* 腿部横梁 */}
      <mesh position={[0, 0.15, 0.15]} rotation={[0, 0, Math.PI / 2]} material={metalMaterial}>
        <cylinderGeometry args={[0.01, 0.01, 0.36, 8]} />
      </mesh>
      <mesh position={[0, 0.15, -0.15]} rotation={[0, 0, Math.PI / 2]} material={metalMaterial}>
        <cylinderGeometry args={[0.01, 0.01, 0.36, 8]} />
      </mesh>
      <mesh position={[0.18, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={metalMaterial}>
        <cylinderGeometry args={[0.01, 0.01, 0.3, 8]} />
      </mesh>
      <mesh position={[-0.18, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={metalMaterial}>
        <cylinderGeometry args={[0.01, 0.01, 0.3, 8]} />
      </mesh>

      {/* 脚垫 */}
      {[[0.18, 0.15], [-0.18, 0.15], [0.18, -0.15], [-0.18, -0.15]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.01, z]} castShadow material={metalMaterial}>
          <cylinderGeometry args={[0.03, 0.03, 0.02, 12]} />
        </mesh>
      ))}
    </group>
  )
}
