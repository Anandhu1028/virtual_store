export default function Lighting() {
  return (
    <group>

      {/* Soft ambient illumination */}
      <ambientLight
        intensity={0.22}
        color="#fff8ef"
      />

      {/* Natural environmental lighting */}
      <hemisphereLight
        args={['#fffaf3', '#a69b8b', 0.4]}
      />

      {/* Premium ceiling tracks */}
      {[-8, -4, 0, 4, 8].map((x) => (
        <group key={x}>

          {/* Black metal track */}
          <mesh position={[x, 4.75, 0]}>
            <boxGeometry args={[0.075, 0.075, 27]} />

            <meshStandardMaterial
              color="#191919"
              metalness={0.65}
              roughness={0.55}
            />
          </mesh>

          {/* Track light fixtures */}
          {[-12, -8, -4, 0, 4, 8, 12].map((z) => (
            <group
              key={z}
              position={[x, 4.55, z]}
            >

              {/* Fixture mounting bracket */}
              <mesh position={[0, 0.15, 0]}>
                <boxGeometry args={[0.065, 0.12, 0.065]} />
                <meshStandardMaterial color="#202020" />
              </mesh>

              {/* Spotlight housing */}
              <mesh>
                <cylinderGeometry
                  args={[0.105, 0.115, 0.28, 24]}
                />

                <meshStandardMaterial
                  color="#181818"
                  metalness={0.45}
                  roughness={0.55}
                />
              </mesh>

              {/* Inner reflector */}
              <mesh position={[0, -0.143, 0]}>
                <cylinderGeometry
                  args={[0.088, 0.088, 0.02, 24]}
                />

                <meshStandardMaterial
                  color="#d6d2ca"
                  metalness={0.6}
                  roughness={0.3}
                />
              </mesh>

              {/* Warm LED surface */}
              <mesh position={[0, -0.157, 0]}>
                <cylinderGeometry
                  args={[0.073, 0.073, 0.008, 24]}
                />

                <meshStandardMaterial
                  color="#fff7e8"
                  emissive="#fff0d9"
                  emissiveIntensity={1.5}
                  toneMapped={false}
                />
              </mesh>

            </group>
          ))}
        </group>
      ))}

      {/* Balanced showroom illumination */}
      {[-7, 0, 7].map((x) =>
        [-9, 0, 9].map((z) => (
          <pointLight
            key={`${x}-${z}`}
            position={[x, 4.2, z]}
            intensity={24}
            distance={12}
            decay={2}
            color="#fff4e5"
          />
        ))
      )}

      {/* Main soft shadow light */}
      <directionalLight
        position={[3, 4.5, 12]}
        intensity={0.65}
        color="#fff8ee"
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