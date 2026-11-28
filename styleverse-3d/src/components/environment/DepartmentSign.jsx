import { Text } from '@react-three/drei'

export default function DepartmentSign({
  title,
  subtitle,
  position,
  rotation = [0, 0, 0],
}) {
  return (
    <group position={position} rotation={rotation}>

      <Text
        fontSize={0.65}
        color="#222222"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
      >
        {title}
      </Text>

      <Text
        position={[0, -0.55, 0]}
        fontSize={0.18}
        color="#777777"
        letterSpacing={0.08}
      >
        {subtitle}
      </Text>

    </group>
  )
}