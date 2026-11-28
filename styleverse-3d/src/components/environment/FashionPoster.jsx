import { useTexture } from '@react-three/drei'
import { SRGBColorSpace } from 'three'

export default function FashionPoster({
  image,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  width = 2.5,
  height = 3.5,
}) {
  const texture = useTexture(image)

  texture.colorSpace = SRGBColorSpace

  return (
    <group position={position} rotation={rotation}>

      {/* Premium black poster frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry
          args={[width + 0.08, height + 0.08, 0.08]}
        />

        <meshStandardMaterial
          color="#222222"
          roughness={0.45}
          metalness={0.2}
        />
      </mesh>

      {/* Fashion poster image */}
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[width, height]} />

        <meshBasicMaterial
          map={texture}
          toneMapped={false}
        />
      </mesh>

    </group>
  )
}