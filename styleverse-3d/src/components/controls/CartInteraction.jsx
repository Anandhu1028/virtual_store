import { useEffect } from 'react'
import useShopStore from '../../store/useShopStore'

export default function CartInteraction({
  active,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!active) return
      if (event.code !== 'KeyB') return
      if (event.repeat) return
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

      state.openCart()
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