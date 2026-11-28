
import { Suspense } from 'react'
import { Text, RoundedBox } from '@react-three/drei'

import ClothingModel from '../products/ClothingModel'
import Hanger from './Hanger'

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

function MetalMaterial({
  color = '#292929',
  roughness = 0.38,
  metalness = 0.75,
}) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
    />
  )
}

function RackSign({ collection }) {
  return (
    <group position={[0, 2.48, 0]}>
      {[-0.48, 0.48].map((x) => (
        <mesh
          key={x}
          position={[x, -0.22, 0]}
        >
          <boxGeometry args={[0.025, 0.25, 0.025]} />
          <MetalMaterial
            color="#222222"
            roughness={0.42}
          />
        </mesh>
      ))}

      <RoundedBox
        args={[1.35, 0.42, 0.055]}
        radius={0.015}
        smoothness={3}
        castShadow
      >
        <meshStandardMaterial
          color="#202020"
          metalness={0.15}
          roughness={0.68}
        />
      </RoundedBox>

      {/* Fine metallic border */}
      <RoundedBox
        args={[1.32, 0.39, 0.012]}
        radius={0.012}
        smoothness={3}
        position={[0, 0, -0.029]}
      >
        <MetalMaterial
          color="#49443e"
          roughness={0.55}
          metalness={0.45}
        />
      </RoundedBox>

      {[0, Math.PI].map((rotation, index) => (
        <group
          key={index}
          rotation={[0, rotation, 0]}
        >
          <Suspense fallback={null}>
            <Text
              position={[0, 0.115, 0.034]}
              fontSize={0.065}
              maxWidth={1.25}
              color="#f5f2eb"
              anchorX="center"
              anchorY="middle"
            >
              {collection.title}
            </Text>

            <Text
              position={[0, 0.015, 0.034]}
              fontSize={0.038}
              color="#c4b8a7"
              anchorX="center"
              anchorY="middle"
            >
              {collection.subtitle}
            </Text>

            <Text
              position={[0, -0.105, 0.034]}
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
      {/* Solid powder-coated steel base */}
      <RoundedBox
        args={[3.4, 0.12, 1.2]}
        radius={0.025}
        smoothness={4}
        position={[0, 0.06, 0]}
        receiveShadow
        castShadow
      >
        <MetalMaterial
          color="#292b2b"
          roughness={0.58}
          metalness={0.55}
        />
      </RoundedBox>

      {/* Lower protective trim */}
      <mesh position={[0, 0.025, 0]}>
        <boxGeometry args={[3.32, 0.04, 1.12]} />
        <MetalMaterial
          color="#151718"
          roughness={0.48}
        />
      </mesh>

      {/* Metal supports */}
      {[-1.5, 1.5].map((x) => (
        <group key={x}>
          <mesh
            position={[x, 1.1, 0]}
            castShadow
          >
            <boxGeometry args={[0.055, 2.2, 0.055]} />
            <MetalMaterial
              color="#303233"
              roughness={0.36}
            />
          </mesh>

          {/* Base mounting plate */}
          <mesh position={[x, 0.135, 0]}>
            <boxGeometry args={[0.17, 0.03, 0.17]} />
            <MetalMaterial
              color="#252728"
              roughness={0.4}
            />
          </mesh>

          {/* Decorative fastening points */}
          {[-0.045, 0.045].map((offset) => (
            <mesh
              key={offset}
              position={[x + offset, 0.155, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry
                args={[0.008, 0.008, 0.002, 10]}
              />
              <MetalMaterial
                color="#717577"
                roughness={0.3}
                metalness={0.85}
              />
            </mesh>
          ))}

          {/* Rod mounting cap */}
          <mesh position={[x, 2.15, 0]}>
            <sphereGeometry args={[0.038, 12, 12]} />
            <MetalMaterial
              color="#2a2c2d"
              roughness={0.32}
            />
          </mesh>
        </group>
      ))}

      {/* Satin black hanging rod */}
      <mesh
        position={[0, 2.15, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry
          args={[0.025, 0.025, 3.1, 24]}
        />
        <MetalMaterial
          color="#363839"
          roughness={0.3}
          metalness={0.85}
        />
      </mesh>

      <RackSign collection={collection} />

      {/* Preserve every interactive GLB garment */}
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
            <Hanger
              position={[0, 2.02, 0]}
              width={collection.hangerWidth}
            />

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
