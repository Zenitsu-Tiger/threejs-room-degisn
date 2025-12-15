import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface PlantProps {
  position?: [number, number, number]
  scale?: number
}

export default function Plant({
  position = [0, 0, 0],
  scale = 1
}: PlantProps) {
  const leavesRef = useRef<THREE.Group>(null)

  const potMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#4a3728',
    roughness: 0.8,
    metalness: 0.1
  }), [])

  const leafMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#228b22',
    roughness: 0.6,
    metalness: 0,
    side: THREE.DoubleSide
  }), [])

  useFrame((state) => {
    if (leavesRef.current) {
      const t = state.clock.elapsedTime
      leavesRef.current.rotation.y = Math.sin(t * 0.5) * 0.05
      leavesRef.current.children.forEach((leaf, i) => {
        leaf.rotation.z = Math.sin(t * 0.8 + i * 0.5) * 0.05
      })
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* 花盆 */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow material={potMaterial}>
        <cylinderGeometry args={[0.25, 0.2, 0.4, 16]} />
      </mesh>

      {/* 花盆边缘 */}
      <mesh position={[0, 0.4, 0]} material={potMaterial}>
        <torusGeometry args={[0.25, 0.03, 8, 16]} />
      </mesh>

      {/* 土壤 */}
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.05, 16]} />
        <meshStandardMaterial color="#3d2914" roughness={1} />
      </mesh>

      {/* 植物主干 */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 0.5, 8]} />
        <meshStandardMaterial color="#4a7c23" roughness={0.8} />
      </mesh>

      {/* 叶子组 */}
      <group ref={leavesRef} position={[0, 0.7, 0]}>
        {/* 大叶子 */}
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <group
            key={i}
            rotation={[0, (angle * Math.PI) / 180, 0]}
            position={[0, i * 0.1, 0]}
          >
            <mesh
              position={[0.2, 0.2, 0]}
              rotation={[0.3, 0, Math.PI / 6 + i * 0.1]}
              castShadow
              material={leafMaterial}
            >
              <planeGeometry args={[0.4, 0.2]} />
            </mesh>
          </group>
        ))}

        {/* 中等叶子 */}
        {[36, 108, 180, 252, 324].map((angle, i) => (
          <group
            key={`mid-${i}`}
            rotation={[0, (angle * Math.PI) / 180, 0]}
            position={[0, 0.3 + i * 0.08, 0]}
          >
            <mesh
              position={[0.15, 0.25, 0]}
              rotation={[0.4, 0, Math.PI / 5]}
              castShadow
              material={leafMaterial}
            >
              <planeGeometry args={[0.3, 0.15]} />
            </mesh>
          </group>
        ))}

        {/* 顶部小叶子 */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <group
            key={`top-${i}`}
            rotation={[0, (angle * Math.PI) / 180, 0]}
            position={[0, 0.8, 0]}
          >
            <mesh
              position={[0.08, 0.1, 0]}
              rotation={[0.5, 0, Math.PI / 4]}
              material={leafMaterial}
            >
              <planeGeometry args={[0.15, 0.08]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 装饰小石子 */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 4) * 0.15,
            0.4,
            Math.sin((i * Math.PI) / 4) * 0.15
          ]}
        >
          <sphereGeometry args={[0.02, 6, 6]} />
          <meshStandardMaterial color="#808080" roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}
