
import { useMemo } from 'react'
import { Object3D } from 'three'

const TRACK_POSITIONS = [-8, -4, 0, 4, 8]
const FIXTURE_POSITIONS = [-12, -8, -4, 0, 4, 8, 12]

const LIGHT_POSITIONS = [
  [-8, -9],
  [0, -9],
  [8, -9],
  [-8, 0],
  [0, 0],
  [8, 0],
  [-8, 9],
  [0, 9],
  [8, 9],
]

function CeilingFixture({ x, z }) {
  return (
    <group position={[x, 4.55, z]}>

      {/* Mounting bracket */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[0.065, 0.12, 0.065]} />
        <meshStandardMaterial
          color="#202020"
          metalness={0.55}
          roughness={0.45}
        />
      </mesh>

      {/* Spotlight housing */}
      <mesh>
        <cylinderGeometry
          args={[0.105, 0.115, 0.28, 24]}
        />
        <meshStandardMaterial
          color="#181818"
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Metallic reflector */}
      <mesh position={[0, -0.143, 0]}>
        <cylinderGeometry
          args={[0.088, 0.088, 0.02, 24]}
        />
        <meshStandardMaterial
          color="#d8d4cd"
          metalness={0.75}
          roughness={0.25}
        />
      </mesh>

      {/* Glowing LED surface */}
      <mesh position={[0, -0.157, 0]}>
        <cylinderGeometry
          args={[0.073, 0.073, 0.008, 24]}
        />
        <meshStandardMaterial
          color="#fffaf1"
          emissive="#fff4e4"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>

    </group>
  )
}

function ShowroomSpotlight({ x, z }) {
  const target = useMemo(() => new Object3D(), [])

  return (
    <group position={[x, 0, z]}>

      {/* A target directly below this light */}
      <primitive object={target} position={[0, 0, 0]} />

      <spotLight
        position={[0, 4.35, 0]}
        target={target}
        color="#fff4e8"
        intensity={65}
        distance={12}
        decay={2}
        angle={0.85}
        penumbra={0.8}
        castShadow={false}
      />

    </group>
  )
}

export default function Lighting() {
  return (
    <group>

      {/* Low-level warm ambient illumination */}
      <ambientLight
        intensity={0.3}
        color="#fffaf4"
      />

      {/* Soft environmental fill light */}
      <hemisphereLight
        args={['#ffffff', '#b5ab9e', 0.65]}
      />

      {/* Existing ceiling track layout */}
      {TRACK_POSITIONS.map((x) => (
        <group key={x}>

          <mesh position={[x, 4.75, 0]}>
            <boxGeometry args={[0.075, 0.075, 27]} />
            <meshStandardMaterial
              color="#191919"
              metalness={0.7}
              roughness={0.4}
            />
          </mesh>

          {FIXTURE_POSITIONS.map((z) => (
            <CeilingFixture
              key={`${x}-${z}`}
              x={x}
              z={z}
            />
          ))}

        </group>
      ))}

      {/* Nine focused overhead lights */}
      {LIGHT_POSITIONS.map(([x, z]) => (
        <ShowroomSpotlight
          key={`${x}-${z}`}
          x={x}
          z={z}
        />
      ))}

      {/* Primary source of soft dynamic shadows */}
      <directionalLight
        position={[3, 4.5, 12]}
        intensity={0.9}
        color="#fff8ef"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-bias={-0.0003}
        shadow-normalBias={0.025}
        shadow-radius={3}
      />

    </group>
  )
}
