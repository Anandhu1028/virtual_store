import { useMemo } from 'react'
import { Vector3, Quaternion } from 'three'

function HangerArm({ start, end }) {
  const { position, quaternion, length } = useMemo(() => {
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

    return {
      position,
      quaternion,
      length,
    }
  }, [start, end])

  return (
    <mesh
      position={position}
      quaternion={quaternion}
      castShadow
    >
      <boxGeometry args={[0.028, length, 0.035]} />

      <meshStandardMaterial
        color="#b99a73"
        roughness={0.8}
        metalness={0}
      />
    </mesh>
  )
}

export default function Hanger({
  position = [0, 0, 0],
  width = 0.48,
}) {
  const halfWidth = width / 2

  return (
    <group position={position}>

      {/* Left wooden shoulder */}
      <HangerArm
        start={[-halfWidth, -0.12, 0]}
        end={[0, 0.035, 0]}
      />

      {/* Right wooden shoulder */}
      <HangerArm
        start={[0, 0.035, 0]}
        end={[halfWidth, -0.12, 0]}
      />

      {/* Rounded shoulder ends */}
      {[-halfWidth, halfWidth].map((x) => (
        <mesh
          key={x}
          position={[x, -0.12, 0]}
        >
          <sphereGeometry args={[0.018, 8, 8]} />

          <meshStandardMaterial
            color="#b99a73"
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* Wooden bottom support */}
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[width, 0.018, 0.022]} />

        <meshStandardMaterial
          color="#b99a73"
          roughness={0.8}
        />
      </mesh>

      {/* Metallic hook stem */}
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry
          args={[0.007, 0.007, 0.08, 12]}
        />

        <meshStandardMaterial
          color="#bfc2c5"
          metalness={0.85}
          roughness={0.35}
        />
      </mesh>

      {/* Curved metallic hook */}
      <mesh
        position={[0.04, 0.13, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <torusGeometry
          args={[0.04, 0.007, 8, 20, Math.PI * 1.5]}
        />

        <meshStandardMaterial
          color="#bfc2c5"
          metalness={0.85}
          roughness={0.35}
        />
      </mesh>

    </group>
  )
}