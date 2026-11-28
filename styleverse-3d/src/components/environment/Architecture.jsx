const FLOOR_COLOR = '#d4d0c8'
const WALL_COLOR = '#eeeae3'
const CEILING_COLOR = '#f4f2ed'
const SKIRTING_COLOR = '#353330'

export default function Architecture() {
  return (
    <group>

      {/* Premium matte porcelain floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[24, 30]} />

        <meshStandardMaterial
          color={FLOOR_COLOR}
          roughness={0.88}
          metalness={0}
        />
      </mesh>

      {/* Large-format tile joints - X axis */}
      {Array.from({ length: 21 }, (_, i) => (
        <mesh
          key={`tile-x-${i}`}
          position={[-12 + i * 1.2, 0.002, 0]}
        >
          <boxGeometry args={[0.008, 0.002, 30]} />

          <meshStandardMaterial
            color="#bdb9b1"
            roughness={1}
          />
        </mesh>
      ))}

      {/* Large-format tile joints - Z axis */}
      {Array.from({ length: 26 }, (_, i) => (
        <mesh
          key={`tile-z-${i}`}
          position={[0, 0.002, -15 + i * 1.2]}
        >
          <boxGeometry args={[24, 0.002, 0.008]} />

          <meshStandardMaterial
            color="#bdb9b1"
            roughness={1}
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

      {/* Premium matte ceiling */}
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