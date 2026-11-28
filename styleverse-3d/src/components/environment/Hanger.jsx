
import { useEffect, useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import {
  MeshStandardMaterial,
  Quaternion,
  SRGBColorSpace,
  Vector2,
  Vector3,
} from 'three'

function HangerArm({
  start,
  end,
  material,
}) {
  const transform = useMemo(() => {
    const a = new Vector3(...start)
    const b = new Vector3(...end)

    const direction = b.clone().sub(a)
    const length = direction.length()

    const position = a.clone()
      .add(b)
      .multiplyScalar(0.5)

    const quaternion = new Quaternion()
      .setFromUnitVectors(
        new Vector3(0, 1, 0),
        direction.normalize()
      )

    return { position, quaternion, length }
  }, [
    start[0], start[1], start[2],
    end[0], end[1], end[2],
  ])

  return (
    <mesh
      position={transform.position}
      quaternion={transform.quaternion}
      material={material}
      castShadow
    >
      <boxGeometry
        args={[0.028, transform.length, 0.035]}
      />
    </mesh>
  )
}

export default function Hanger({
  position = [0, 0, 0],
  width = 0.48,
}) {
  const halfWidth = width / 2

  const textures = useTexture({
    map: '/textures/wood/color.jpg',
    normalMap: '/textures/wood/normal.jpg',
    roughnessMap: '/textures/wood/roughness.jpg',
  })

  const woodMaterial = useMemo(() => {
    textures.map.colorSpace = SRGBColorSpace
    textures.map.needsUpdate = true

    return new MeshStandardMaterial({
      map: textures.map,
      normalMap: textures.normalMap,
      roughnessMap: textures.roughnessMap,
      color: '#ffffff',
      metalness: 0,
      roughness: 0.65,
     normalScale: new Vector2(0.12, 0.12),
    })
  }, [textures])

  const hookMaterial = useMemo(() => {
    return new MeshStandardMaterial({
      color: '#bfc4c7',
      metalness: 0.85,
      roughness: 0.28,
    })
  }, [])

  useEffect(() => {
    return () => {
      woodMaterial.dispose()
      hookMaterial.dispose()
    }
  }, [woodMaterial, hookMaterial])

  return (
    <group position={position}>

      {/* Left wooden shoulder */}
      <HangerArm
        start={[-halfWidth, -0.12, 0]}
        end={[0, 0.035, 0]}
        material={woodMaterial}
      />

      {/* Right wooden shoulder */}
      <HangerArm
        start={[0, 0.035, 0]}
        end={[halfWidth, -0.12, 0]}
        material={woodMaterial}
      />

      {/* Smooth wooden shoulder ends */}
      {[-halfWidth, halfWidth].map((x) => (
        <mesh
          key={x}
          position={[x, -0.12, 0]}
          material={woodMaterial}
          castShadow
        >
          <sphereGeometry args={[0.018, 12, 12]} />
        </mesh>
      ))}

      {/* Wooden horizontal support */}
      <mesh
        position={[0, -0.12, 0]}
        material={woodMaterial}
        castShadow
      >
        <boxGeometry args={[width, 0.018, 0.022]} />
      </mesh>

      {/* Brushed metal hook stem */}
      <mesh
        position={[0, 0.07, 0]}
        material={hookMaterial}
        castShadow
      >
        <cylinderGeometry
          args={[0.007, 0.007, 0.08, 12]}
        />
      </mesh>

      {/* Curved metallic hook */}
      <mesh
        position={[0.04, 0.13, 0]}
        rotation={[0, 0, Math.PI / 2]}
        material={hookMaterial}
        castShadow
      >
        <torusGeometry
          args={[0.04, 0.007, 8, 20, Math.PI * 1.5]}
        />
      </mesh>

    </group>
  )
}
