import { useEffect } from 'react'
import useShopStore from '../../store/useShopStore'

export default function ProductInteraction({ active }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!active) return
      if (event.code !== 'KeyE') return
      if (event.repeat) return
      if (!document.pointerLockElement) return

      const {
        focusedProduct,
        selectedProduct,
        setSelectedProduct,
        clearFocusedProduct,
      } = useShopStore.getState()

      if (!focusedProduct || selectedProduct) {
        return
      }

      event.preventDefault()

      // Open product details
      setSelectedProduct(focusedProduct)

      // Clear current product focus
      clearFocusedProduct()

      // Release mouse controls
      document.exitPointerLock()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [active])

  return null
}