import {
  RoundedBox,
  MeshReflectorMaterial,
} from '@react-three/drei'

export default function StoreMirror({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  reflective = true,
}) {
  return (
    <group position={position} rotation={rotation}>

      {/* Premium wooden outer frame */}
      <RoundedBox
        args={[1.3, 2.65, 0.12]}
        radius={0.035}
        smoothness={4}
        position={[0, 1.45, 0]}
      >
        <meshStandardMaterial
          color="#b79a76"
          roughness={0.8}
        />
      </RoundedBox>

      {/* Inner black frame */}
      <RoundedBox
        args={[1.16, 2.51, 0.045]}
        radius={0.015}
        position={[0, 1.45, 0.075]}
      >
        <meshStandardMaterial
          color="#242424"
          roughness={0.65}
        />
      </RoundedBox>

      {/* Mirror surface */}
      <mesh position={[0, 1.45, 0.105]}>
        <planeGeometry args={[1.08, 2.43]} />

        {reflective ? (
          <MeshReflectorMaterial
            resolution={256}
            blur={[0, 0]}
            mixBlur={0}
            mixStrength={1}
            mirror={1}
            roughness={0}
            metalness={0}
            color="#ffffff"
          />
        ) : (
          <meshStandardMaterial
            color="#aeb8bd"
            metalness={0.9}
            roughness={0.15}
          />
        )}
      </mesh>

      {/* Integrated vertical LED strips */}
      {[-0.6, 0.6].map((x) => (
        <mesh
          key={x}
          position={[x, 1.45, 0.075]}
        >
          <boxGeometry args={[0.018, 2.48, 0.025]} />

          <meshStandardMaterial
            color="#fff5e5"
            emissive="#ffe5bd"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>
      ))}

    </group>
  )
}