import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader } from '@react-three/drei'
import RestaurantScene from './components/RestaurantScene'
import CameraController from './components/CameraController'
import './index.css'

function App() {
  const [autoRotate, setAutoRotate] = useState(true)
  const [viewMode, setViewMode] = useState<'orbit' | 'walkthrough'>('orbit')

  return (
    <>
      <div className="ui-overlay">
        <h1>现代餐厅设计</h1>
        <p>Three.js + React Three Fiber 演示</p>
      </div>

      <div className="mode-toggle">
        <button
          className={autoRotate ? 'active' : ''}
          onClick={() => setAutoRotate(!autoRotate)}
        >
          {autoRotate ? '停止旋转' : '自动旋转'}
        </button>
        <button
          className={viewMode === 'walkthrough' ? 'active' : ''}
          onClick={() => setViewMode(viewMode === 'orbit' ? 'walkthrough' : 'orbit')}
        >
          {viewMode === 'orbit' ? '漫游模式' : '环绕模式'}
        </button>
      </div>

      <div className="controls-hint">
        <span><kbd>鼠标左键</kbd> 旋转视角</span>
        <span><kbd>鼠标右键</kbd> 平移</span>
        <span><kbd>滚轮</kbd> 缩放</span>
      </div>

      <Canvas
        shadows
        camera={{ position: [8, 6, 8], fov: 50 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance'
        }}
      >
        <color attach="background" args={['#1a1a2e']} />
        <fog attach="fog" args={['#1a1a2e', 15, 30]} />

        <Suspense fallback={null}>
          <RestaurantScene />
          <CameraController autoRotate={autoRotate} viewMode={viewMode} />
        </Suspense>
      </Canvas>

      <Loader />
    </>
  )
}

export default App
