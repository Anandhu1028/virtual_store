import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  ContactShadows,
  Html,
} from '@react-three/drei'

import ClothingModel from './ClothingModel'

function LoadingModel() {
  return (
    <Html center>
      <div className="whitespace-nowrap text-xs text-neutral-500">
        Loading product...
      </div>
    </Html>
  )
}

export default function ProductPreview({
  product,
  color,
}) {
  return (
    <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-2xl bg-[#efede8]">

      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 0.2, 2.5],
          fov: 40,
        }}
      >

        <color
          attach="background"
          args={['#efede8']}
        />

        <ambientLight intensity={1.2} />

        <directionalLight
          position={[3, 5, 4]}
          intensity={2.5}
        />

        <directionalLight
          position={[-3, 2, -2]}
          intensity={1}
        />

        <Suspense fallback={<LoadingModel />}>

          <ClothingModel
            model={product.model}
            height={1.4}
            position={[0, 0, 0]}
            color={color}
            anchor="center"
            interactive={false}
          />

          <ContactShadows
            position={[0, -0.8, 0]}
            opacity={0.25}
            scale={4}
            blur={2.5}
            far={3}
            resolution={256}
          />

        </Suspense>

        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom
          enableRotate
          autoRotate
          autoRotateSpeed={1.2}
          minDistance={1.8}
          maxDistance={4}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.6}
        />

      </Canvas>

      <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-2 text-[10px] font-medium tracking-widest text-neutral-600">
        360° PRODUCT VIEW
      </div>

      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/80 px-4 py-2 text-[10px] text-neutral-500 backdrop-blur-md">
        Drag to rotate · Scroll to zoom
      </div>

    </div>
  )
}