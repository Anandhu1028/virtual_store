import { useMemo } from 'react'
import * as THREE from 'three'

export default function TShirt({
  color = '#e5dfd4',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()

    shape.moveTo(-0.14, 0.48)
    shape.lineTo(-0.34, 0.42)
    shape.lineTo(-0.52, 0.18)
    shape.lineTo(-0.34, 0.06)
    shape.lineTo(-0.25, 0.22)
    shape.lineTo(-0.25, -0.48)
    shape.lineTo(0.25, -0.48)
    shape.lineTo(0.25, 0.22)
    shape.lineTo(0.34, 0.06)
    shape.lineTo(0.52, 0.18)
    shape.lineTo(0.34, 0.42)
    shape.lineTo(0.14, 0.48)

    shape.quadraticCurveTo(
      0, 0.23, -0.14, 0.48
    )

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
      steps: 1,
    })
  }, [])

  return (
    <group position={position} rotation={rotation}>
      <mesh
        geometry={geometry}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={color}
          roughness={0.95}
          metalness={0}
        />
      </mesh>
    </group>
  )
}