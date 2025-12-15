import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

interface CameraControllerProps {
  autoRotate: boolean
  viewMode: 'orbit' | 'walkthrough'
}

export default function CameraController({
  autoRotate,
  viewMode
}: CameraControllerProps) {
  const controlsRef = useRef<any>(null)
  const { camera } = useThree()
  const timeRef = useRef(0)
  const targetPosition = useRef(new THREE.Vector3(8, 6, 8))
  const targetLookAt = useRef(new THREE.Vector3(0, 1, 0))

  const walkthroughPath = [
    { pos: [8, 3, 8], lookAt: [0, 1, 0] },
    { pos: [6, 2, 4], lookAt: [0, 1, -2] },
    { pos: [0, 2, 5], lookAt: [0, 1, 0] },
    { pos: [-6, 2, 4], lookAt: [-4, 1, -2] },
    { pos: [-6, 3, -2], lookAt: [0, 1, -6] },
    { pos: [0, 2.5, -3], lookAt: [0, 1.5, -7] },
    { pos: [6, 3, -2], lookAt: [4, 1, -2] },
    { pos: [6, 4, 4], lookAt: [0, 1, 0] },
  ]

  useEffect(() => {
    if (viewMode === 'orbit') {
      targetPosition.current.set(8, 6, 8)
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 1, 0)
      }
    }
  }, [viewMode])

  useFrame((_state, delta) => {
    if (viewMode === 'walkthrough') {
      timeRef.current += delta * 0.15

      const pathLength = walkthroughPath.length
      const t = timeRef.current % pathLength
      const currentIndex = Math.floor(t)
      const nextIndex = (currentIndex + 1) % pathLength
      const alpha = t - currentIndex

      const smoothAlpha = alpha * alpha * (3 - 2 * alpha)

      const currentPath = walkthroughPath[currentIndex]
      const nextPath = walkthroughPath[nextIndex]

      targetPosition.current.lerpVectors(
        new THREE.Vector3(...currentPath.pos as [number, number, number]),
        new THREE.Vector3(...nextPath.pos as [number, number, number]),
        smoothAlpha
      )

      targetLookAt.current.lerpVectors(
        new THREE.Vector3(...currentPath.lookAt as [number, number, number]),
        new THREE.Vector3(...nextPath.lookAt as [number, number, number]),
        smoothAlpha
      )

      camera.position.lerp(targetPosition.current, 0.05)

      const currentLookAt = new THREE.Vector3()
      camera.getWorldDirection(currentLookAt)
      currentLookAt.add(camera.position)
      currentLookAt.lerp(targetLookAt.current, 0.03)
      camera.lookAt(currentLookAt)
    }
  })

  if (viewMode === 'walkthrough') {
    return null
  }

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      autoRotate={autoRotate}
      autoRotateSpeed={0.5}
      enableDamping
      dampingFactor={0.05}
      minDistance={3}
      maxDistance={20}
      maxPolarAngle={Math.PI / 2.1}
      minPolarAngle={0.2}
      target={[0, 1, 0]}
    />
  )
}
