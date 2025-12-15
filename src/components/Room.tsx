import * as THREE from 'three'
import { useMemo } from 'react'

export default function Room() {
  const wallMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2d3436',
    roughness: 0.8,
    metalness: 0.1
  }), [])

  const floorMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1a1a2e',
    roughness: 0.3,
    metalness: 0.2
  }), [])

  const ceilingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1e272e',
    roughness: 0.9,
    metalness: 0
  }), [])

  const accentMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e94560',
    roughness: 0.3,
    metalness: 0.5,
    emissive: '#e94560',
    emissiveIntensity: 0.1
  }), [])

  return (
    <group>
      {/* 地板 */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        material={floorMaterial}
      >
        <planeGeometry args={[16, 16]} />
      </mesh>

      {/* 天花板 */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 5, 0]}
        material={ceilingMaterial}
      >
        <planeGeometry args={[16, 16]} />
      </mesh>

      {/* 后墙 */}
      <mesh position={[0, 2.5, -8]} receiveShadow material={wallMaterial}>
        <boxGeometry args={[16, 5, 0.2]} />
      </mesh>

      {/* 前墙（带开口） */}
      <mesh position={[-5.5, 2.5, 8]} receiveShadow material={wallMaterial}>
        <boxGeometry args={[5, 5, 0.2]} />
      </mesh>
      <mesh position={[5.5, 2.5, 8]} receiveShadow material={wallMaterial}>
        <boxGeometry args={[5, 5, 0.2]} />
      </mesh>
      <mesh position={[0, 4.5, 8]} receiveShadow material={wallMaterial}>
        <boxGeometry args={[6, 1, 0.2]} />
      </mesh>

      {/* 左墙 */}
      <mesh position={[-8, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow material={wallMaterial}>
        <boxGeometry args={[16, 5, 0.2]} />
      </mesh>

      {/* 右墙 */}
      <mesh position={[8, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow material={wallMaterial}>
        <boxGeometry args={[16, 5, 0.2]} />
      </mesh>

      {/* 装饰条纹 - 墙面 */}
      <mesh position={[0, 0.1, -7.85]} material={accentMaterial}>
        <boxGeometry args={[16, 0.1, 0.05]} />
      </mesh>
      <mesh position={[-7.85, 0.1, 0]} rotation={[0, Math.PI / 2, 0]} material={accentMaterial}>
        <boxGeometry args={[16, 0.1, 0.05]} />
      </mesh>
      <mesh position={[7.85, 0.1, 0]} rotation={[0, Math.PI / 2, 0]} material={accentMaterial}>
        <boxGeometry args={[16, 0.1, 0.05]} />
      </mesh>

      {/* 天花板装饰线 */}
      <mesh position={[0, 4.9, 0]}>
        <ringGeometry args={[1.5, 1.8, 32]} />
        <meshStandardMaterial color="#e94560" emissive="#e94560" emissiveIntensity={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* 地板木纹装饰 */}
      {[-6, -4, -2, 0, 2, 4, 6].map((x, i) => (
        <mesh key={i} position={[x, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.05, 16]} />
          <meshStandardMaterial color="#2d3436" transparent opacity={0.3} />
        </mesh>
      ))}
    </group>
  )
}
