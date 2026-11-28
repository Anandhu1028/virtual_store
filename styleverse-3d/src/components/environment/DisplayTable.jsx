import { Suspense } from 'react'
import { RoundedBox, Text } from '@react-three/drei'
import FoldedClothing from './FoldedClothing'

const collections = [
  { color: '#d8c5ab', count: 4 },
  { color: '#343434', count: 3 },
  { color: '#82947c', count: 4 },
  { color: '#b58c7c', count: 3 },
  { color: '#8195ac', count: 4 },
  { color: '#eae7df', count: 3 },
]

export default function DisplayTable({
  position = [0, 0, 0],
}) {
  return (
    <group position={position}>

      {/* Premium oak tabletop */}
      <RoundedBox
        args={[3.5, 0.12, 1.8]}
        radius={0.025}
        smoothness={4}
        position={[0, 0.9, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#b79a76"
          roughness={0.82}
          metalness={0}
        />
      </RoundedBox>

      {/* Tabletop edge detailing */}
      <RoundedBox
        args={[3.42, 0.045, 1.72]}
        radius={0.015}
        position={[0, 0.825, 0]}
      >
        <meshStandardMaterial
          color="#927859"
          roughness={0.85}
        />
      </RoundedBox>

      {/* Black metal legs */}
      {[-1.55, 1.55].map((x) =>
        [-0.72, 0.72].map((z) => (
          <mesh
            key={`${x}-${z}`}
            position={[x, 0.43, z]}
            castShadow
          >
            <boxGeometry
              args={[0.065, 0.86, 0.065]}
            />

            <meshStandardMaterial
              color="#202020"
              metalness={0.55}
              roughness={0.55}
            />
          </mesh>
        ))
      )}

      {/* Lower wooden shelf */}
      <RoundedBox
        args={[3.15, 0.08, 1.45]}
        radius={0.015}
        position={[0, 0.2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#b79a76"
          roughness={0.85}
        />
      </RoundedBox>

      {/* Realistic folded clothing stacks */}
      {collections.map(({ color, count }, i) => (
        <group
          key={i}
          position={[
            -1.1 + (i % 3) * 1.1,
            0.99,
            i < 3 ? -0.43 : 0.43,
          ]}
        >

          {Array.from({ length: count }, (_, layer) => (
            <FoldedClothing
              key={layer}
              color={color}
              position={[
                Math.sin(layer * 1.7 + i) * 0.012,
                layer * 0.085,
                Math.cos(layer * 1.3 + i) * 0.008,
              ]}
              rotation={[
                0,
                Math.sin(layer + i) * 0.025,
                0,
              ]}
              showCollar={layer === count - 1}
            />
          ))}

        </group>
      ))}

      {/* Premium retail information stand */}
      <group
        position={[1.4, 1.07, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      >

        {/* Sign base */}
        <RoundedBox
          args={[0.24, 0.025, 0.16]}
          radius={0.008}
          position={[0, -0.095, 0]}
        >
          <meshStandardMaterial
            color="#242424"
            roughness={0.65}
          />
        </RoundedBox>

        {/* Sign body */}
        <RoundedBox
          args={[0.23, 0.22, 0.025]}
          radius={0.008}
        >
          <meshStandardMaterial
            color="#f5f1e9"
            roughness={0.85}
          />
        </RoundedBox>

        <Suspense fallback={null}>

          <Text
            position={[0, 0.067, 0.015]}
            fontSize={0.019}
            color="#343434"
            anchorX="center"
            anchorY="middle"
          >
            STYLEVERSE
          </Text>

          <Text
            position={[0, 0.02, 0.015]}
            fontSize={0.015}
            color="#777777"
            anchorX="center"
            anchorY="middle"
          >
            ESSENTIALS
          </Text>

          <Text
            position={[0, -0.042, 0.015]}
            fontSize={0.034}
            color="#242424"
            anchorX="center"
            anchorY="middle"
          >
            ₹499
          </Text>

        </Suspense>

      </group>

    </group>
  )
}