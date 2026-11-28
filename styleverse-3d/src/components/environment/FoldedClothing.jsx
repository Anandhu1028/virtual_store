import { RoundedBox, Line } from '@react-three/drei'
import { useMemo } from 'react'
import { Color } from 'three'

export default function FoldedClothing({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#e8dfd1',
  showCollar = false,
}) {
  const seamColor = useMemo(() => {
    return new Color(color)
      .multiplyScalar(0.78)
      .getStyle()
  }, [color])

  return (
    <group position={position} rotation={rotation}>

      {/* Main folded fabric */}
      <RoundedBox
        args={[0.68, 0.055, 0.49]}
        radius={0.025}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={color}
          roughness={1}
          metalness={0}
        />
      </RoundedBox>

      {/* Upper folded layer */}
      <RoundedBox
        args={[0.65, 0.035, 0.46]}
        radius={0.015}
        smoothness={4}
        position={[0, 0.035, -0.008]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={color}
          roughness={0.95}
        />
      </RoundedBox>

      {/* Front fabric fold */}
      <RoundedBox
        args={[0.65, 0.035, 0.065]}
        radius={0.015}
        position={[0, 0.005, 0.23]}
      >
        <meshStandardMaterial
          color={color}
          roughness={1}
        />
      </RoundedBox>

      {/* Front stitching */}
      <Line
        points={[
          [-0.29, 0.052, 0.205],
          [0.29, 0.052, 0.205],
        ]}
        color={seamColor}
        lineWidth={1}
      />

      {/* Left folded seam */}
      <Line
        points={[
          [-0.29, 0.053, -0.18],
          [-0.29, 0.053, 0.18],
        ]}
        color={seamColor}
        lineWidth={0.8}
      />

      {/* Right folded seam */}
      <Line
        points={[
          [0.29, 0.053, -0.18],
          [0.29, 0.053, 0.18],
        ]}
        color={seamColor}
        lineWidth={0.8}
      />

      {/* Visible neckline on top garment */}
      {showCollar && (
        <group position={[0, 0.056, -0.105]}>

          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry
              args={[0.075, 0.105, 40]}
            />

            <meshStandardMaterial
              color={seamColor}
              roughness={1}
              side={2}
            />
          </mesh>

          {/* Neck label */}
          <mesh
            position={[0, 0.003, -0.05]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.065, 0.025]} />

            <meshStandardMaterial
              color="#dedbd3"
              roughness={1}
            />
          </mesh>

        </group>
      )}

    </group>
  )
}