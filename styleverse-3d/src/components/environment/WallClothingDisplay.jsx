import { Suspense } from 'react'
import { RoundedBox, Text } from '@react-three/drei'
import ClothingModel from '../products/ClothingModel'
import FoldedClothing from './FoldedClothing'
import Hanger from './Hanger'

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

export default function WallClothingDisplay({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  type = 'tshirt',
}) {
  const product = collections[type] || collections.tshirt

  return (
    <group position={position} rotation={rotation}>

      {/* Premium wooden back panel */}
      <RoundedBox
        args={[3.2, 3.4, 0.12]}
        radius={0.025}
        position={[0, 1.8, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          color="#b89d7b"
          roughness={0.85}
        />
      </RoundedBox>

      {/* Ivory inner display panel */}
      <mesh position={[0, 1.8, 0.075]}>
        <boxGeometry args={[2.95, 3.15, 0.035]} />
        <meshStandardMaterial
          color="#eeeae3"
          roughness={0.95}
        />
      </mesh>

      {/* Category header */}
      <mesh position={[0, 3.12, 0.12]}>
        <boxGeometry args={[2.95, 0.42, 0.06]} />
        <meshStandardMaterial color="#252525" />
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

      {/* Black hanging rod */}
      <mesh
        position={[0, 2.65, 0.4]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry
          args={[0.022, 0.022, 2.65, 16]}
        />
        <meshStandardMaterial
          color="#242424"
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>

      {/* Rod mounting brackets */}
      {[-1.25, 1.25].map((x) => (
        <mesh
          key={x}
          position={[x, 2.65, 0.24]}
        >
          <boxGeometry args={[0.05, 0.05, 0.35]} />
          <meshStandardMaterial color="#242424" />
        </mesh>
      ))}

      {/* Front-facing featured garments */}
      {[-0.95, 0, 0.95].map((x, index) => (
        <group key={index} position={[x, 0, 0.4]}>

          <Hanger position={[0, 2.52, 0]} />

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

      {/* Wooden display shelves */}
      {[0.35, 1.15].map((y) => (
        <RoundedBox
          key={y}
          args={[2.95, 0.075, 0.7]}
          radius={0.015}
          position={[0, y, 0.4]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#b79a76"
            roughness={0.85}
          />
        </RoundedBox>
      ))}

      {/* Folded clothing stacks */}
      {[0.35, 1.15].map((y) =>
        [-0.95, 0, 0.95].map((x, index) => (
          <group
            key={`${y}-${index}`}
            position={[x, y + 0.067, 0.4]}
          >
            {Array.from({ length: 3 }, (_, layer) => (
              <FoldedClothing
                key={layer}
                position={[0, layer * 0.085, 0]}
                color={product.color}
                showCollar={layer === 2}
              />
            ))}
          </group>
        ))
      )}

      {/* Product price label */}
      <mesh position={[0, 1.15, 0.765]}>
        <boxGeometry args={[0.45, 0.14, 0.015]} />
        <meshStandardMaterial color="#f8f5ef" />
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