import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'

const SPEED = 4
const PLAYER_RADIUS = 0.35
const EYE_HEIGHT = 1.7

const MOVEMENT_KEYS = [
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
]

// ========================================
// STORE COLLISION OBJECTS
// ========================================

const obstacles = [

  // Men's and women's clothing racks
  ...[-7, 7].flatMap((x) =>
    [-8, -2, 4].map((z) => ({
      x,
      z,
      width: 3.4,
      depth: 1.2,
    }))
  ),

  // Central display tables
  ...[-7, 0, 7].map((z) => ({
    x: 0,
    z,
    width: 3.5,
    depth: 1.8,
  })),

  // Checkout counter
  {
    x: 0,
    z: -12.5,
    width: 5.15,
    depth: 1.55,
  },

  // Men's wall-mounted clothing displays
  ...[-3, 2].map((z) => ({
    x: -11.4,
    z,
    width: 0.9,
    depth: 3.2,
  })),

  // Women's wall-mounted clothing displays
  ...[-3, 2].map((z) => ({
    x: 11.4,
    z,
    width: 0.9,
    depth: 3.2,
  })),
]

// ========================================
// COLLISION DETECTION
// ========================================

function canMove(x, z) {
  // Store boundaries
  if (
    x < -11.5 ||
    x > 11.5 ||
    z < -14.5 ||
    z > 14.5
  ) {
    return false
  }

  // Furniture collision
  return !obstacles.some((object) => {
    const nearestX = THREE.MathUtils.clamp(
      x,
      object.x - object.width / 2,
      object.x + object.width / 2
    )

    const nearestZ = THREE.MathUtils.clamp(
      z,
      object.z - object.depth / 2,
      object.z + object.depth / 2
    )

    const dx = x - nearestX
    const dz = z - nearestZ

    return (
      dx * dx + dz * dz <
      PLAYER_RADIUS ** 2
    )
  })
}

// ========================================
// FIRST-PERSON PLAYER
// ========================================

export default function Player({
  active,
  onUnlock,
}) {
  const { camera } = useThree()

  const controls = useRef(null)
  const keys = useRef({})

  const velocity = useRef(new THREE.Vector3())
  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())

  // Initial player position
  useEffect(() => {
    camera.position.set(0, EYE_HEIGHT, 13)
    camera.lookAt(0, EYE_HEIGHT, 0)
  }, [camera])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        !active ||
        !controls.current?.isLocked ||
        !MOVEMENT_KEYS.includes(event.code)
      ) {
        return
      }

      event.preventDefault()
      keys.current[event.code] = true
    }

    const handleKeyUp = (event) => {
      keys.current[event.code] = false
    }

    const resetKeys = () => {
      keys.current = {}
      velocity.current.set(0, 0, 0)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', resetKeys)

    document.addEventListener(
      'visibilitychange',
      resetKeys
    )

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )

      window.removeEventListener(
        'keyup',
        handleKeyUp
      )

      window.removeEventListener(
        'blur',
        resetKeys
      )

      document.removeEventListener(
        'visibilitychange',
        resetKeys
      )
    }
  }, [active])

  // Player movement
  useFrame((_, delta) => {
    if (
      !active ||
      !controls.current?.isLocked
    ) {
      keys.current = {}
      velocity.current.set(0, 0, 0)
      return
    }

    const dt = Math.min(delta, 0.05)

    // Camera-facing direction
    camera.getWorldDirection(forward.current)

    forward.current.y = 0
    forward.current.normalize()

    // Sideways movement direction
    right.current
      .crossVectors(forward.current, camera.up)
      .normalize()

    direction.current.set(0, 0, 0)

    // Move forward
    if (
      keys.current.KeyW ||
      keys.current.ArrowUp
    ) {
      direction.current.add(forward.current)
    }

    // Move backward
    if (
      keys.current.KeyS ||
      keys.current.ArrowDown
    ) {
      direction.current.sub(forward.current)
    }

    // Move right
    if (
      keys.current.KeyD ||
      keys.current.ArrowRight
    ) {
      direction.current.add(right.current)
    }

    // Move left
    if (
      keys.current.KeyA ||
      keys.current.ArrowLeft
    ) {
      direction.current.sub(right.current)
    }

    // Consistent diagonal movement speed
    direction.current
      .normalize()
      .multiplyScalar(SPEED)

    // Smooth acceleration and deceleration
    velocity.current.lerp(
      direction.current,
      1 - Math.exp(-12 * dt)
    )

    const nextX =
      camera.position.x +
      velocity.current.x * dt

    const nextZ =
      camera.position.z +
      velocity.current.z * dt

    // X-axis collision
    if (canMove(nextX, camera.position.z)) {
      camera.position.x = nextX
    } else {
      velocity.current.x = 0
    }

    // Z-axis collision
    if (canMove(camera.position.x, nextZ)) {
      camera.position.z = nextZ
    } else {
      velocity.current.z = 0
    }

    // Maintain realistic eye height
    camera.position.y = EYE_HEIGHT
  })

  return (
    <PointerLockControls
      ref={controls}
      selector="#enter-store"
      onUnlock={() => {
        keys.current = {}
        velocity.current.set(0, 0, 0)
        onUnlock?.()
      }}
    />
  )
}