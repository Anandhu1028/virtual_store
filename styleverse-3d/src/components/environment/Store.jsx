import { Suspense } from 'react'

import Architecture from './Architecture'
import Lighting from './Lighting'
import ClothingRack from './ClothingRack'
import DisplayTable from './DisplayTable'
import DepartmentSign from './DepartmentSign'
import WallPanel from './WallPanel'
import CheckoutCounter from './CheckoutCounter'
import FashionPoster from './FashionPoster'
import WallClothingDisplay from './WallClothingDisplay'
import StoreMirror from './StoreMirror'

const menRacks = [
  { z: -8, type: 'tshirt' },
  { z: -2, type: 'hoodie' },
  { z: 4, type: 'shirt' },
]

const womenRacks = [
  { z: -8, type: 'shirt' },
  { z: -2, type: 'tshirt' },
  { z: 4, type: 'hoodie' },
]

export default function Store() {
  return (
    <group>

      {/* Store architecture */}
      <Architecture />

      {/* Store lighting */}
      <Lighting />

      {/* Men's clothing section */}
      {menRacks.map(({ z, type }) => (
        <ClothingRack
          key={`men-${z}`}
          position={[-7, 0, z]}
          type={type}
        />
      ))}

      {/* Women's clothing section */}
      {womenRacks.map(({ z, type }) => (
        <ClothingRack
          key={`women-${z}`}
          position={[7, 0, z]}
          type={type}
        />
      ))}

      {/* Central display tables */}
      {[-7, 0, 7].map((z) => (
        <DisplayTable
          key={`table-${z}`}
          position={[0, 0, z]}
        />
      ))}

      {/* Premium wooden wall panels */}
      <WallPanel
        position={[-7, 2.3, -14.7]}
      />

      <WallPanel
        position={[7, 2.3, -14.7]}
      />

      {/* Store branding and signage */}
      <Suspense fallback={null}>

        <DepartmentSign
          title="STYLEVERSE"
          subtitle="FASHION FOR EVERYONE"
          position={[0, 3.6, -14.7]}
        />

        <DepartmentSign
          title="MEN"
          subtitle="EVERYDAY ESSENTIALS"
          position={[-11.7, 3.9, -2]}
          rotation={[0, Math.PI / 2, 0]}
        />

        <DepartmentSign
          title="WOMEN"
          subtitle="DISCOVER YOUR STYLE"
          position={[11.7, 3.9, -2]}
          rotation={[0, -Math.PI / 2, 0]}
        />

      </Suspense>

      {/* Checkout counter */}
      <Suspense fallback={null}>
        <CheckoutCounter
          position={[0, 0, -12.5]}
        />
      </Suspense>

      {/* Fashion advertising posters */}
      <Suspense fallback={null}>

        <FashionPoster
          image="/images/posters/men.png"
          position={[-11.7, 2.4, -8]}
          rotation={[0, Math.PI / 2, 0]}
          width={2.5}
          height={3.5}
        />

        <FashionPoster
          image="/images/posters/women.png"
          position={[11.7, 2.4, -8]}
          rotation={[0, -Math.PI / 2, 0]}
          width={2.5}
          height={3.5}
        />

        <FashionPoster
          image="/images/posters/collection.png"
          position={[-11.7, 2.4, 7]}
          rotation={[0, Math.PI / 2, 0]}
          width={2.5}
          height={3.5}
        />


        {/* ========================================
    PREMIUM WALL CLOTHING DISPLAYS
======================================== */}

{/* Men's wall displays */}

<WallClothingDisplay
  position={[-11.75, 0, -3]}
  rotation={[0, Math.PI / 2, 0]}
  type="tshirt"
/>

<WallClothingDisplay
  position={[-11.75, 0, 2]}
  rotation={[0, Math.PI / 2, 0]}
  type="shirt"
/>

{/* Women's wall displays */}

<WallClothingDisplay
  position={[11.75, 0, -3]}
  rotation={[0, -Math.PI / 2, 0]}
  type="hoodie"
/>

<WallClothingDisplay
  position={[11.75, 0, 2]}
  rotation={[0, -Math.PI / 2, 0]}
  type="tshirt"
/>


{/* ========================================
    PREMIUM SHOWROOM MIRRORS
======================================== */}

{/* Men's section */}

<StoreMirror
  position={[-11.75, 0, -11.5]}
  rotation={[0, Math.PI / 2, 0]}
/>

<StoreMirror
  position={[-11.75, 0, 11]}
  rotation={[0, Math.PI / 2, 0]}
  reflective={false}
/>

{/* Women's section */}

<StoreMirror
  position={[11.75, 0, -11.5]}
  rotation={[0, -Math.PI / 2, 0]}
/>

<StoreMirror
  position={[11.75, 0, 11]}
  rotation={[0, -Math.PI / 2, 0]}
  reflective={false}
/>

      </Suspense>

    </group>
  )
}