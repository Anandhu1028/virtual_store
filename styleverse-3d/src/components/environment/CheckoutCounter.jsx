import { Text, RoundedBox } from '@react-three/drei'

export default function CheckoutCounter({
  position = [0, 0, -12.5],
}) {
  return (
   <group
        position={position}
        userData={{ isCheckout: true }}
        >


            {/* Checkout signage */}
<Text
  position={[0, 2.35, 0]}
  fontSize={0.25}
  color="#252525"
  letterSpacing={0.18}
  anchorX="center"
  anchorY="middle"
>
  CHECKOUT
</Text>

      {/* Counter body */}
      <RoundedBox
        args={[5, 1.1, 1.4]}
        radius={0.035}
        position={[0, 0.55, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#bba082"
          roughness={0.6}
        />
      </RoundedBox>

      {/* Countertop */}
      <RoundedBox
        args={[5.15, 0.1, 1.55]}
        radius={0.02}
        position={[0, 1.15, 0]}
      >
        <meshStandardMaterial
          color="#252525"
          roughness={0.35}
        />
      </RoundedBox>

      {/* Counter branding */}
      <Text
        position={[0, 0.65, 0.72]}
        fontSize={0.3}
        color="#ffffff"
        letterSpacing={0.12}
      >
        STYLEVERSE
      </Text>

      {/* Bottom LED */}
      <mesh position={[0, 0.08, 0.71]}>
        <boxGeometry args={[4.8, 0.025, 0.02]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffe1ae"
          emissiveIntensity={3}
        />
      </mesh>

      {/* Billing computers */}
      {[-1.4, 1.4].map((x) => (
        <group key={x} position={[x, 1.2, 0]}>

          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[0.35, 0.08, 0.3]} />
            <meshStandardMaterial color="#222222" />
          </mesh>

          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.06, 0.4, 0.06]} />
            <meshStandardMaterial color="#222222" />
          </mesh>

          <mesh position={[0, 0.48, 0]}>
            <boxGeometry args={[0.65, 0.42, 0.055]} />
            <meshStandardMaterial color="#171717" />
          </mesh>

          <mesh position={[0, 0.48, -0.031]}>
            <planeGeometry args={[0.58, 0.35]} />
            <meshStandardMaterial
              color="#303b45"
              emissive="#303b45"
              emissiveIntensity={0.5}
              side={2}
            />
          </mesh>

        </group>
      ))}

    </group>
  )
}