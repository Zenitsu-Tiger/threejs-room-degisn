import { useMemo } from 'react'
import * as THREE from 'three'

interface DiningTableProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

export default function DiningTable({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1
}: DiningTableProps) {
  const woodMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#4a3728',
    roughness: 0.4,
    metalness: 0.1
  }), [])

  const marbleMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#f5f5f5',
    roughness: 0.2,
    metalness: 0.3
  }), [])

  const metalMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#b8860b',
    roughness: 0.2,
    metalness: 0.9
  }), [])

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* 桌面 */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow material={marbleMaterial}>
        <cylinderGeometry args={[0.9, 0.9, 0.05, 32]} />
      </mesh>

      {/* 桌面边缘装饰 */}
      <mesh position={[0, 0.75, 0]} material={metalMaterial}>
        <torusGeometry args={[0.9, 0.02, 16, 32]} />
      </mesh>

      {/* 桌腿底座 */}
      <mesh position={[0, 0.35, 0]} castShadow material={woodMaterial}>
        <cylinderGeometry args={[0.08, 0.15, 0.7, 16]} />
      </mesh>

      {/* 桌脚底盘 */}
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow material={metalMaterial}>
        <cylinderGeometry args={[0.4, 0.45, 0.04, 32]} />
      </mesh>

      {/* 桌上装饰 - 花瓶 */}
      <group position={[0, 0.78, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.06, 0.08, 0.2, 16]} />
          <meshStandardMaterial color="#e94560" roughness={0.3} metalness={0.1} />
        </mesh>
        {/* 花朵 */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <mesh
            key={i}
            position={[
              Math.cos(angle * Math.PI / 180) * 0.05,
              0.15,
              Math.sin(angle * Math.PI / 180) * 0.05
            ]}
          >
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#ff6b6b' : '#ffd93d'}
              emissive={i % 2 === 0 ? '#ff6b6b' : '#ffd93d'}
              emissiveIntensity={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* 餐具 - 盘子 */}
      {[[0.3, 0.2], [-0.3, 0.2], [0.3, -0.2], [-0.3, -0.2]].map(([x, z], i) => (
        <group key={i} position={[x, 0.78, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.12, 0.12, 0.01, 24]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.1} />
          </mesh>
          {/* 叉子 */}
          <mesh position={[0.08, 0.01, 0]} rotation={[0, 0.3, 0]} castShadow>
            <boxGeometry args={[0.01, 0.005, 0.1]} />
            <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.1} />
          </mesh>
          {/* 刀 */}
          <mesh position={[-0.08, 0.01, 0]} rotation={[0, -0.3, 0]} castShadow>
            <boxGeometry args={[0.01, 0.005, 0.1]} />
            <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      ))}

      {/* 蜡烛 */}
      <group position={[0.2, 0.78, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.1, 12]} />
          <meshStandardMaterial color="#f5f5dc" roughness={0.8} />
        </mesh>
        <pointLight position={[0, 0.08, 0]} intensity={2} color="#ff9f43" distance={1} />
        <mesh position={[0, 0.06, 0]}>
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshStandardMaterial color="#ff9f43" emissive="#ff9f43" emissiveIntensity={2} />
        </mesh>
      </group>
    </group>
  )
}
