
import { useEffect, useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import { RepeatWrapping, SRGBColorSpace } from 'three'

export default function OakMaterial({
  repeatX = 2,
  repeatY = 1,
  color = '#ffffff',
  roughness = 0.72,
}) {
  const sources = useTexture({
    map: '/textures/wood/color.jpg',
    normalMap: '/textures/wood/normal.jpg',
    roughnessMap: '/textures/wood/roughness.jpg',
  })

  const textures = useMemo(() => {
    const result = {}

    Object.entries(sources).forEach(([key, original]) => {
      const texture = original.clone()

      texture.wrapS = RepeatWrapping
      texture.wrapT = RepeatWrapping
      texture.repeat.set(repeatX, repeatY)

      if (key === 'map') {
        texture.colorSpace = SRGBColorSpace
      }

      texture.needsUpdate = true
      result[key] = texture
    })

    return result
  }, [sources, repeatX, repeatY])

  useEffect(() => {
    return () => {
      Object.values(textures).forEach(
        (texture) => texture.dispose()
      )
    }
  }, [textures])

  return (
    <meshStandardMaterial
      map={textures.map}
      normalMap={textures.normalMap}
      roughnessMap={textures.roughnessMap}
      color={color}
      roughness={roughness}
      metalness={0}
      normalScale={[0.18, 0.18]}
    />
  )
}
