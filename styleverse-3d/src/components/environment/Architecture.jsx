
import { useEffect, useMemo } from 'react'
import {
  MeshReflectorMaterial,
  useTexture,
} from '@react-three/drei'

import {
  RepeatWrapping,
  SRGBColorSpace,
} from 'three'

const WALL_COLOR = '#eeeae3'
const CEILING_COLOR = '#f4f2ed'
const SKIRTING_COLOR = '#353330'

function GlossyMarbleMaterial() {
  const sourceTextures = useTexture({
    map: '/textures/floor/color.jpg',
    normalMap: '/textures/floor/normal.jpg',
    roughnessMap: '/textures/floor/roughness.jpg',
  })

  const textures = useMemo(() => {
    const result = {}

    Object.entries(sourceTextures).forEach(
      ([key, original]) => {
        const texture = original.clone()

        texture.wrapS = RepeatWrapping
        texture.wrapT = RepeatWrapping
        texture.repeat.set(8, 10)

        if (key === 'map') {
          texture.colorSpace = SRGBColorSpace
        }

        texture.needsUpdate = true
        result[key] = texture
      }
    )

    return result
  }, [sourceTextures])

  useEffect(() => {
    return () => {
      Object.values(textures).forEach(
        (texture) => texture.dispose()
      )
    }
  }, [textures])

  return (
    <MeshReflectorMaterial
      map={textures.map}
      normalMap={textures.normalMap}
      roughnessMap={textures.roughnessMap}
      color="#ffffff"
      metalness={0}
      roughness={0.18}
      normalScale={[0.12, 0.12]}

      // Real-time floor reflection
      resolution={512}
      mirror={0.35}
      mixStrength={1}
      mixBlur={0.7}
      blur={[180, 80]}
      mixContrast={1}
      depthScale={0}
    />
  )
}

export default function Architecture() {
  return (
    <group>

      {/* Glossy reflective marble floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[24, 30]} />
        <GlossyMarbleMaterial />
      </mesh>

      {/* Marble tile joints — X direction */}
      {Array.from({ length: 21 }, (_, i) => (
        <mesh
          key={`tile-x-${i}`}
          position={[-12 + i * 1.2, 0.003, 0]}
        >
          <boxGeometry args={[0.006, 0.002, 30]} />
          <meshStandardMaterial
            color="#8b8986"
            roughness={0.65}
            transparent
            opacity={0.48}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Marble tile joints — Z direction */}
      {Array.from({ length: 26 }, (_, i) => (
        <mesh
          key={`tile-z-${i}`}
          position={[0, 0.003, -15 + i * 1.2]}
        >
          <boxGeometry args={[24, 0.002, 0.006]} />
          <meshStandardMaterial
            color="#8b8986"
            roughness={0.65}
            transparent
            opacity={0.48}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Back wall */}
      <mesh
        position={[0, 2.5, -15]}
        receiveShadow
      >
        <boxGeometry args={[24, 5, 0.2]} />
        <meshStandardMaterial
          color={WALL_COLOR}
          roughness={0.95}
        />
      </mesh>

      {/* Left wall */}
      <mesh
        position={[-12, 2.5, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.2, 5, 30]} />
        <meshStandardMaterial
          color={WALL_COLOR}
          roughness={0.95}
        />
      </mesh>

      {/* Right wall */}
      <mesh
        position={[12, 2.5, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.2, 5, 30]} />
        <meshStandardMaterial
          color={WALL_COLOR}
          roughness={0.95}
        />
      </mesh>

      {/* Back wall skirting */}
      <mesh position={[0, 0.065, -14.87]}>
        <boxGeometry args={[23.8, 0.13, 0.055]} />
        <meshStandardMaterial
          color={SKIRTING_COLOR}
          roughness={0.75}
        />
      </mesh>

      {/* Left wall skirting */}
      <mesh position={[-11.87, 0.065, 0]}>
        <boxGeometry args={[0.055, 0.13, 29.8]} />
        <meshStandardMaterial
          color={SKIRTING_COLOR}
          roughness={0.75}
        />
      </mesh>

      {/* Right wall skirting */}
      <mesh position={[11.87, 0.065, 0]}>
        <boxGeometry args={[0.055, 0.13, 29.8]} />
        <meshStandardMaterial
          color={SKIRTING_COLOR}
          roughness={0.75}
        />
      </mesh>

      {/* Existing ceiling */}
      <mesh position={[0, 5, 0]}>
        <boxGeometry args={[24, 0.15, 30]} />
        <meshStandardMaterial
          color={CEILING_COLOR}
          roughness={1}
        />
      </mesh>

    </group>
  )
}
