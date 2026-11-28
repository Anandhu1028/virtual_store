
import { Suspense } from 'react'
import { RoundedBox, Text } from '@react-three/drei'

import ClothingModel from '../products/ClothingModel'
import FoldedClothing from './FoldedClothing'
import Hanger from './Hanger'
import OakMaterial from '../materials/OakMaterial'

const collections = {
  tshirt: {
    title: 'EVERYDAY ESSENTIALS',
    model: '/models/clothing/tshirt.glb',
    height: 0.85,
    price: '₹499',
    color: '#d8c5ab',
  },

  hoodie: {
    title: 'MODERN COMFORT',
    model: '/models/clothing/hoodie.glb',
    height: 0.95,
    price: '₹999',
    color: '#82947c',
  },

  shirt: {
    title: 'SMART CASUALS',
    model: '/models/clothing/shirt.glb',
    height: 0.9,
    price: '₹799',
    color: '#eae7df',
  },
}

function BlackMetalMaterial() {
  return (
    <meshStandardMaterial
      color="#292b2c"
      metalness={0.75}
      roughness={0.35}
    />
  )
}

export default function WallClothingDisplay({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  type = 'tshirt',
}) {
  const product =
    collections[type] || collections.tshirt

  return (
    <group position={position} rotation={rotation}>

      {/* Natural wood back panel */}
      <RoundedBox
        args={[3.2, 3.4, 0.12]}
        radius={0.025}
        smoothness={4}
        position={[0, 1.8, 0]}
        castShadow
        receiveShadow
      >
        <OakMaterial
          repeatX={2}
          repeatY={2}
          roughness={0.72}
        />
      </RoundedBox>

      {/* Ivory retail display surface */}
      <mesh
        position={[0, 1.8, 0.075]}
        receiveShadow
      >
        <boxGeometry args={[2.95, 3.15, 0.035]} />

        <meshStandardMaterial
          color="#eeeae3"
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* Inner border details */}
      {[-1.46, 1.46].map((x) => (
        <mesh
          key={x}
          position={[x, 1.8, 0.096]}
        >
          <boxGeometry args={[0.012, 3.08, 0.012]} />

          <meshStandardMaterial
            color="#c0b2a0"
            metalness={0.25}
            roughness={0.55}
          />
        </mesh>
      ))}

      {/* Premium category header */}
      <mesh position={[0, 3.12, 0.12]}>
        <boxGeometry args={[2.95, 0.42, 0.06]} />

        <meshStandardMaterial
          color="#202020"
          roughness={0.58}
          metalness={0.2}
        />
      </mesh>

      <Suspense fallback={null}>
        <Text
          position={[0, 3.15, 0.16]}
          fontSize={0.13}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {product.title}
        </Text>
      </Suspense>

      {/* Satin black hanging rod */}
      <mesh
        position={[0, 2.65, 0.4]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry
          args={[0.022, 0.022, 2.65, 24]}
        />
        <BlackMetalMaterial />
      </mesh>

      {/* Metal rod mounting brackets */}
      {[-1.25, 1.25].map((x) => (
        <group key={x}>

          <mesh position={[x, 2.65, 0.24]}>
            <boxGeometry args={[0.05, 0.05, 0.35]} />
            <BlackMetalMaterial />
          </mesh>

          {/* Mounting bolts */}
          <mesh
            position={[x, 2.65, 0.42]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry
              args={[0.035, 0.035, 0.015, 16]}
            />

            <meshStandardMaterial
              color="#747778"
              metalness={0.85}
              roughness={0.25}
            />
          </mesh>

        </group>
      ))}

      {/* Existing front-facing interactive garments */}
      {[-0.95, 0, 0.95].map((x, index) => (
        <group
          key={index}
          position={[x, 0, 0.4]}
        >

          <Hanger
            position={[0, 2.52, 0]}
          />

          <Suspense fallback={null}>
            <ClothingModel
              model={product.model}
              position={[0, 2.45, 0]}
              height={product.height}
              anchor="top"
            />
          </Suspense>

        </group>
      ))}

      {/* Real oak shelves */}
      {[0.35, 1.15].map((y) => (
        <RoundedBox
          key={y}
          args={[2.95, 0.075, 0.7]}
          radius={0.015}
          smoothness={4}
          position={[0, y, 0.4]}
          castShadow
          receiveShadow
        >
          <OakMaterial
            repeatX={2}
            repeatY={1}
            roughness={0.72}
          />
        </RoundedBox>
      ))}

      {/* Existing folded clothing stacks */}
      {[0.35, 1.15].map((y) =>
        [-0.95, 0, 0.95].map((x, index) => (
          <group
            key={`${y}-${index}`}
            position={[x, y + 0.067, 0.4]}
          >

            {Array.from(
              { length: 3 },
              (_, layer) => (
                <FoldedClothing
                  key={layer}
                  position={[
                    0,
                    layer * 0.085,
                    0,
                  ]}
                  color={product.color}
                  showCollar={layer === 2}
                />
              )
            )}

          </group>
        ))
      )}

      {/* Existing price label */}
      <mesh position={[0, 1.15, 0.765]}>
        <boxGeometry args={[0.45, 0.14, 0.015]} />

        <meshStandardMaterial
          color="#f8f5ef"
          roughness={0.8}
        />
      </mesh>

      <Suspense fallback={null}>
        <Text
          position={[0, 1.15, 0.78]}
          fontSize={0.075}
          color="#242424"
          anchorX="center"
          anchorY="middle"
        >
          {product.price}
        </Text>
      </Suspense>

    </group>
  )
}
