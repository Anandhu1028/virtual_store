import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Raycaster, Vector2 } from 'three'
import useShopStore from '../../store/useShopStore'

export default function CheckoutInteraction({
  active,
  onFocus,
}) {
  const { camera, scene } = useThree()

  const focusedRef = useRef(false)
  const lastCheck = useRef(0)

  const raycaster = useMemo(() => {
    const ray = new Raycaster()
    ray.near = 0.1
    ray.far = 3.5
    return ray
  }, [])

  const center = useMemo(
    () => new Vector2(0, 0),
    []
  )

  useFrame(({ clock }) => {
    if (!active || !document.pointerLockElement) {
      if (focusedRef.current) {
        focusedRef.current = false
        onFocus(false)
      }

      return
    }

    if (
      clock.elapsedTime - lastCheck.current < 0.1
    ) {
      return
    }

    lastCheck.current = clock.elapsedTime

    raycaster.setFromCamera(center, camera)

    const intersections =
      raycaster.intersectObjects(
        scene.children,
        true
      )

    let checkoutFocused = false

    for (const intersection of intersections) {
      if (!intersection.object.isMesh) continue

      let object = intersection.object
      let visible = true

      while (object) {
        if (!object.visible) {
          visible = false
          break
        }

        object = object.parent
      }

      if (!visible) continue

      object = intersection.object

      while (object) {
        if (object.userData?.isCheckout) {
          checkoutFocused = true
          break
        }

        object = object.parent
      }

      // Prevent interaction through other objects
      break
    }

    if (
      focusedRef.current !== checkoutFocused
    ) {
      focusedRef.current = checkoutFocused
      onFocus(checkoutFocused)
    }
  })

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!active) return
      if (event.code !== 'KeyE') return
      if (event.repeat) return
      if (!focusedRef.current) return
      if (!document.pointerLockElement) return

      const state = useShopStore.getState()

      if (
        state.selectedProduct ||
        state.cartOpen ||
        state.checkoutOpen
      ) {
        return
      }

      event.preventDefault()

      if (state.cart.length === 0) {
        state.openCart()
      } else {
        state.openCheckout()
      }

      state.clearFocusedProduct()

      document.exitPointerLock()
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    )

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [active])

  return null
}