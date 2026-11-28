export default function WallPanel({
  position,
  rotation = [0, 0, 0],
}) {
  return (
    <group position={position} rotation={rotation}>

      {/* Background panel */}
      <mesh>
        <boxGeometry args={[4, 4.5, 0.12]} />
        <meshStandardMaterial color="#c7b49b" />
      </mesh>

      {/* Wooden vertical slats */}
      {Array.from({ length: 25 }, (_, i) => (
        <mesh
          key={i}
          position={[-1.92 + i * 0.16, 0, 0.1]}
        >
          <boxGeometry args={[0.08, 4.5, 0.08]} />
          <meshStandardMaterial
            color="#a68a69"
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* LED strips */}
      {[-1.95, 1.95].map((x) => (
        <mesh key={x} position={[x, 0, 0.16]}>
          <boxGeometry args={[0.025, 4.3, 0.02]} />
          <meshStandardMaterial
            color="#fff5df"
            emissive="#ffe2b4"
            emissiveIntensity={2}
          />
        </mesh>
      ))}
    </group>
  )
}