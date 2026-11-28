import { Suspense } from 'react'
import { Text, RoundedBox } from '@react-three/drei'

import ClothingModel from '../products/ClothingModel'
import Hanger from './Hanger'

// ========================================
// PRODUCT COLLECTIONS
// ========================================

const collections = {
  tshirt: {
    title: 'OVERSIZED T-SHIRTS',
    subtitle: 'EVERYDAY ESSENTIALS',
    price: '₹499',
    model: '/models/clothing/tshirt.glb',

    height: 0.85,
    garmentY: 1.96,
    hangerWidth: 0.48,

    colors: [
      null,
      '#d4d4d4',
      '#626262',
      '#a8b5a2',
      '#b88c7b',
      '#72889c',
      null,
    ],
  },

  hoodie: {
    title: 'PREMIUM HOODIES',
    subtitle: 'MODERN COMFORT',
    price: '₹999',
    model: '/models/clothing/hoodie.glb',

    height: 0.95,
    garmentY: 1.88,
    hangerWidth: 0.52,

    colors: [
      null,
      '#c8c8c8',
      '#707070',
      null,
      '#a4a49a',
      '#c5b8a7',
      null,
    ],
  },

  shirt: {
    title: 'CASUAL SHIRTS',
    subtitle: 'SMART CASUALS',
    price: '₹799',
    model: '/models/clothing/shirt.glb',

    height: 0.9,
    garmentY: 1.94,
    hangerWidth: 0.46,

    colors: [
      null,
      '#a9bacb',
      '#c7b4a2',
      '#727272',
      '#b6c4ad',
      null,
      '#d2c3bd',
    ],
  },
}

// ========================================
// PREMIUM RACK SIGNAGE
// ========================================

function RackSign({ collection }) {
  return (
    <group position={[0, 2.48, 0]}>

      {/* Sign mounting supports */}
      {[-0.48, 0.48].map((x) => (
        <mesh
          key={x}
          position={[x, -0.22, 0]}
        >
          <boxGeometry args={[0.025, 0.25, 0.025]} />

          <meshStandardMaterial
            color="#252525"
            metalness={0.6}
            roughness={0.5}
          />
        </mesh>
      ))}

      {/* Premium sign board */}
      <RoundedBox
        args={[1.35, 0.42, 0.055]}
        radius={0.015}
        smoothness={3}
      >
        <meshStandardMaterial
          color="#252525"
          roughness={0.85}
        />
      </RoundedBox>

      {/* Double-sided category signage */}
      {[0, Math.PI].map((rotation, index) => (
        <group
          key={index}
          rotation={[0, rotation, 0]}
        >
          <Suspense fallback={null}>

            {/* Category name */}
            <Text
              position={[0, 0.115, 0.032]}
              fontSize={0.065}
              maxWidth={1.25}
              color="#f5f2eb"
              anchorX="center"
              anchorY="middle"
            >
              {collection.title}
            </Text>

            {/* Category description */}
            <Text
              position={[0, 0.015, 0.032]}
              fontSize={0.038}
              color="#c4b8a7"
              anchorX="center"
              anchorY="middle"
            >
              {collection.subtitle}
            </Text>

            {/* Price */}
            <Text
              position={[0, -0.105, 0.032]}
              fontSize={0.085}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
            >
              {collection.price}
            </Text>

          </Suspense>
        </group>
      ))}

    </group>
  )
}

// ========================================
// MAIN CLOTHING RACK
// ========================================

export default function ClothingRack({
  position = [0, 0, 0],
  type = 'tshirt',
}) {
  const collection =
    collections[type] || collections.tshirt

  const count = 7
  const spacing = 0.4

  return (
    <group position={position}>

      {/* Premium matte rack base */}
      <RoundedBox
        args={[3.4, 0.12, 1.2]}
        radius={0.025}
        smoothness={3}
        position={[0, 0.06, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          color="#292929"
          roughness={0.8}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Base edge detailing */}
      <mesh position={[0, 0.025, 0]}>
        <boxGeometry args={[3.32, 0.04, 1.12]} />

        <meshStandardMaterial
          color="#171717"
          roughness={0.85}
        />
      </mesh>

      {/* Vertical metal supports */}
      {[-1.5, 1.5].map((x) => (
        <group key={x}>

          <mesh
            position={[x, 1.1, 0]}
            castShadow
          >
            <boxGeometry args={[0.055, 2.2, 0.055]} />

            <meshStandardMaterial
              color="#252525"
              metalness={0.65}
              roughness={0.5}
            />
          </mesh>

          {/* Support mounting plates */}
          <mesh position={[x, 0.135, 0]}>
            <boxGeometry args={[0.17, 0.03, 0.17]} />

            <meshStandardMaterial
              color="#252525"
              metalness={0.6}
              roughness={0.5}
            />
          </mesh>

        </group>
      ))}

      {/* Main hanging rod */}
      <mesh
        position={[0, 2.15, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry
          args={[0.025, 0.025, 3.1, 16]}
        />

        <meshStandardMaterial
          color="#292929"
          metalness={0.75}
          roughness={0.4}
        />
      </mesh>

      {/* Premium category and pricing board */}
      <RackSign collection={collection} />

      {/* Realistic hanging garments */}
      <Suspense fallback={null}>

        {Array.from({ length: count }, (_, i) => (
          <group
            key={`${type}-${i}`}
            position={[
              (i - (count - 1) / 2) * spacing,
              0,
              0,
            ]}
            rotation={[0, Math.PI / 2, 0]}
          >

            {/* Product-specific wooden hanger */}
            <Hanger
              position={[0, 2.02, 0]}
              width={collection.hangerWidth}
            />

            {/* Realistic GLB garment */}
            <ClothingModel
              model={collection.model}
              position={[
                0,
                collection.garmentY,
                0,
              ]}
              height={collection.height}
              color={
                collection.colors[
                  i % collection.colors.length
                ]
              }
              anchor="top"
            />

          </group>
        ))}

      </Suspense>

    </group>
  )
}