import { useMemo } from 'react'
import * as THREE from 'three'

interface WineShelfProps {
  position?: [number, number, number]
}

export default function WineShelf({ position = [0, 0, 0] }: WineShelfProps) {
  const woodMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2d1f14',
    roughness: 0.6,
    metalness: 0.1
  }), [])

  const glassMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#87ceeb',
    transparent: true,
    opacity: 0.2,
    roughness: 0,
    metalness: 0.1,
    transmission: 0.8
  }), [])

  const bottleColors = ['#722f37', '#1a472a', '#8b4513', '#2f4f4f', '#4a0e0e']

  return (
    <group position={position}>
      {/* 酒架主框架 */}
      <mesh castShadow material={woodMaterial}>
        <boxGeometry args={[4, 2.5, 0.3]} />
      </mesh>

      {/* 玻璃背板 */}
      <mesh position={[0, 0, 0.1]} material={glassMaterial}>
        <boxGeometry args={[3.8, 2.3, 0.02]} />
      </mesh>

      {/* LED背光 */}
      <rectAreaLight
        position={[0, 0, 0.05]}
        width={3.5}
        height={2}
        intensity={3}
        color="#e94560"
      />

      {/* 层架 */}
      {[-0.8, 0, 0.8].map((y, shelfIndex) => (
        <group key={shelfIndex}>
          {/* 层板 */}
          <mesh position={[0, y, 0.2]} material={woodMaterial}>
            <boxGeometry args={[3.6, 0.03, 0.25]} />
          </mesh>

          {/* 酒瓶 */}
          {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((x, bottleIndex) => (
            <group key={bottleIndex} position={[x, y + 0.15, 0.2]}>
              {/* 瓶身 */}
              <mesh castShadow>
                <cylinderGeometry args={[0.04, 0.04, 0.25, 12]} />
                <meshStandardMaterial
                  color={bottleColors[(shelfIndex + bottleIndex) % bottleColors.length]}
                  roughness={0.3}
                  metalness={0.1}
                />
              </mesh>
              {/* 瓶颈 */}
              <mesh position={[0, 0.15, 0]} castShadow>
                <cylinderGeometry args={[0.015, 0.03, 0.08, 12]} />
                <meshStandardMaterial
                  color={bottleColors[(shelfIndex + bottleIndex) % bottleColors.length]}
                  roughness={0.3}
                  metalness={0.1}
                />
              </mesh>
              {/* 瓶塞/瓶盖 */}
              <mesh position={[0, 0.2, 0]}>
                <cylinderGeometry args={[0.018, 0.015, 0.02, 8]} />
                <meshStandardMaterial color="#b8860b" metalness={0.8} />
              </mesh>
              {/* 标签 */}
              <mesh position={[0, 0, 0.041]} rotation={[0, 0, 0]}>
                <planeGeometry args={[0.05, 0.08]} />
                <meshStandardMaterial color="#f5f5dc" />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* 顶部装饰 */}
      <mesh position={[0, 1.35, 0.15]}>
        <boxGeometry args={[4, 0.08, 0.3]} />
        <meshStandardMaterial color="#b8860b" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* 底部装饰 */}
      <mesh position={[0, -1.35, 0.15]}>
        <boxGeometry args={[4, 0.08, 0.3]} />
        <meshStandardMaterial color="#b8860b" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* 侧边装饰柱 */}
      {[-1.9, 1.9].map((x, i) => (
        <mesh key={i} position={[x, 0, 0.2]} material={woodMaterial}>
          <boxGeometry args={[0.1, 2.5, 0.2]} />
        </mesh>
      ))}

      {/* 酒杯悬挂架 */}
      <group position={[0, -1.6, 0.3]}>
        <mesh material={woodMaterial}>
          <boxGeometry args={[3, 0.05, 0.3]} />
        </mesh>
        {/* 悬挂槽 */}
        {[-1.2, -0.6, 0, 0.6, 1.2].map((x, i) => (
          <group key={i} position={[x, -0.1, 0]}>
            <mesh>
              <boxGeometry args={[0.1, 0.15, 0.25]} />
              <meshStandardMaterial color="#2d1f14" />
            </mesh>
            {/* 悬挂的酒杯 */}
            <mesh position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.04, 0.08, 16, 1, true]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transparent
                opacity={0.4}
                roughness={0}
                transmission={0.9}
              />
            </mesh>
            <mesh position={[0, -0.22, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.08, 8]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transparent
                opacity={0.4}
                roughness={0}
              />
            </mesh>
            <mesh position={[0, -0.27, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.01, 16]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transparent
                opacity={0.4}
                roughness={0}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* 装饰灯光 */}
      <spotLight
        position={[0, 1.5, 1]}
        angle={0.6}
        penumbra={0.5}
        intensity={20}
        color="#ffaa77"
        target-position={[0, 0, 0]}
      />
    </group>
  )
}
