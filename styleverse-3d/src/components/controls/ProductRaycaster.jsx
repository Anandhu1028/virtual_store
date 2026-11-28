import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Raycaster, Vector2 } from 'three'

import useShopStore from '../../store/useShopStore'

const INTERACTION_DISTANCE = 3.5
const SCAN_INTERVAL = 0.1

function findProduct(object) {
  let current = object

  while (current) {
    if (
      current.userData?.isProduct &&
      current.userData?.product
    ) {
      return current.userData.product
    }

    current = current.parent
  }

  return null
}

export default function ProductRaycaster({
  active,
}) {
  const { camera, scene } = useThree()

  const raycaster = useMemo(
    () => new Raycaster(),
    []
  )

  const center = useMemo(
    () => new Vector2(0, 0),
    []
  )

  const elapsed = useRef(0)

  const setFocusedProduct = useShopStore(
    (state) => state.setFocusedProduct
  )

  useFrame((_, delta) => {
    if (!active) {
      setFocusedProduct(null)
      return
    }

    if (!document.pointerLockElement) {
      setFocusedProduct(null)
      return
    }

    // Scan only 10 times per second
    elapsed.current += delta

    if (elapsed.current < SCAN_INTERVAL) {
      return
    }

    elapsed.current = 0

    raycaster.near = 0.1
    raycaster.far = INTERACTION_DISTANCE

    raycaster.setFromCamera(center, camera)

    const intersections =
      raycaster.intersectObjects(
        scene.children,
        true
      )

    let detectedProduct = null

    for (const intersection of intersections) {
      const object = intersection.object

      if (!object.visible) continue

      if (object.isMesh) {
        detectedProduct = findProduct(object)

        // Stop at the first visible mesh
        // to prevent selection through furniture
        break
      }
    }

    setFocusedProduct(detectedProduct)
  })

  return null
}