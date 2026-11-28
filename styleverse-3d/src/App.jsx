import {
  useCallback,
  useRef,
  useState,
} from 'react'

import { Canvas } from '@react-three/fiber'

import {
  ArrowRight,
  ShoppingBag as BagIcon,
} from 'lucide-react'

import Store from './components/environment/Store'

import Player from './components/controls/Player'

import ProductRaycaster from './components/controls/ProductRaycaster'

import ProductInteraction from './components/controls/ProductInteraction'

import CartInteraction from './components/controls/CartInteraction'

import CheckoutInteraction from './components/controls/CheckoutInteraction'

import WelcomeScreen from './components/ui/WelcomeScreen'

import StoreHUD from './components/ui/StoreHUD'

import ProductDetails from './components/ui/ProductDetails'

import ShoppingBag from './components/ui/ShoppingBag'

import CheckoutPrompt from './components/ui/CheckoutPrompt'

import VirtualCheckout from './components/ui/VirtualCheckout'

import useShopStore from './store/useShopStore'

export default function App() {
  const [entered, setEntered] = useState(false)
  const [paused, setPaused] = useState(false)

  const [checkoutFocused, setCheckoutFocused] =
    useState(false)

  const canvasRef = useRef(null)
  const lockElementRef = useRef(null)

  const selectedProduct = useShopStore(
    (state) => state.selectedProduct
  )

  const cartOpen = useShopStore(
    (state) => state.cartOpen
  )

  const checkoutOpen = useShopStore(
    (state) => state.checkoutOpen
  )

  const cart = useShopStore(
    (state) => state.cart
  )

  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const panelOpen = Boolean(
    selectedProduct ||
    cartOpen ||
    checkoutOpen
  )

  const movementActive =
    entered && !panelOpen && !paused

  const handleUnlock = useCallback(() => {
    const state = useShopStore.getState()

    state.clearFocusedProduct()

    setCheckoutFocused(false)

    if (
      state.selectedProduct ||
      state.cartOpen ||
      state.checkoutOpen
    ) {
      setPaused(true)
      return
    }

    setEntered(false)
    setPaused(false)
  }, [])

  const handleCloseProduct = useCallback(() => {
    useShopStore.getState().closeProduct()
    setPaused(true)
  }, [])

  const handleCloseCart = useCallback(() => {
    useShopStore.getState().closeCart()
    setPaused(true)
  }, [])

  const handleCloseCheckout = useCallback(() => {
    useShopStore.getState().closeCheckout()
    setPaused(true)
  }, [])

  const handleOpenCheckout = useCallback(() => {
    const state = useShopStore.getState()

    if (state.cart.length === 0) return

    state.openCheckout()

    setPaused(true)
  }, [])

  const handleBackToCart = useCallback(() => {
    const state = useShopStore.getState()

    state.closeCheckout()
    state.openCart()

    setPaused(true)
  }, [])

  const handleOpenCart = useCallback(() => {
    const state = useShopStore.getState()

    state.openCart()
    state.clearFocusedProduct()

    setCheckoutFocused(false)
    setPaused(true)

    if (document.pointerLockElement) {
      lockElementRef.current =
        document.pointerLockElement

      document.exitPointerLock()
    }
  }, [])

  const handleResume = async () => {
    try {
      const target =
        lockElementRef.current ||
        canvasRef.current

      if (!target) return

      await target.requestPointerLock()

      setPaused(false)
      setCheckoutFocused(false)
    } catch (error) {
      console.error(
        'Unable to resume navigation:',
        error
      )
    }
  }

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#f5f3ef]">

      {/* Main 3D showroom */}
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 1.7, 13],
          fov: 70,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          canvasRef.current = gl.domElement
        }}
      >

        <color
          attach="background"
          args={['#f5f3ef']}
        />

        <Store />

        <Player
          active={movementActive}
          onUnlock={handleUnlock}
        />

        <ProductRaycaster
          active={
            movementActive &&
            !checkoutFocused
          }
        />

        <CheckoutInteraction
          active={movementActive}
          onFocus={setCheckoutFocused}
        />

      </Canvas>

      {/* Product keyboard interaction */}
      <ProductInteraction
        active={
          movementActive &&
          !checkoutFocused
        }
      />

      {/* Shopping bag keyboard interaction */}
      <CartInteraction
        active={movementActive}
      />

      {/* Store HUD */}
      {entered && !panelOpen && (
        <StoreHUD />
      )}

      {/* Checkout interaction prompt */}
      {movementActive && checkoutFocused && (
        <CheckoutPrompt />
      )}

      {/* Shopping bag keyboard hint */}
      {movementActive && (

        <div className="pointer-events-none absolute bottom-20 right-6 z-30 flex items-center gap-2 rounded-xl bg-black/70 px-3 py-2 text-xs text-white backdrop-blur-md">

          <BagIcon size={15} />

          <span>Shopping bag</span>

          <span className="rounded bg-white/20 px-2 py-1">
            B
          </span>

        </div>

      )}

      {/* Product details */}
      {selectedProduct && (

        <ProductDetails
          key={selectedProduct.variantId}
          product={selectedProduct}
          onClose={handleCloseProduct}
        />

      )}

      {/* Shopping bag drawer */}
      {cartOpen && !selectedProduct && !checkoutOpen && (

        <ShoppingBag
          onClose={handleCloseCart}
          onCheckout={handleOpenCheckout}
        />

      )}

      {/* Virtual checkout */}
      {checkoutOpen && !selectedProduct && (

        <VirtualCheckout
          onClose={handleCloseCheckout}
          onBack={handleBackToCart}
        />

      )}

      {/* Resume showroom */}
      {entered && paused && !panelOpen && (

        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/20 p-4 backdrop-blur-[2px]">

          <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-xl">

            <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-400">
              STYLEVERSE
            </p>

            <h2 className="mt-3 text-xl font-semibold">
              Continue exploring
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              Resume your virtual shopping experience.
            </p>

            <button
              onClick={handleResume}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neutral-900 py-3.5 text-sm font-medium text-white"
            >
              Resume shopping
              <ArrowRight size={16} />
            </button>

            <button
              onClick={handleOpenCart}
              className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-200 py-3.5 text-sm font-medium hover:bg-neutral-50"
            >
              <BagIcon size={17} />

              View shopping bag ({itemCount})
            </button>

          </div>

        </div>

      )}

      {/* Welcome screen */}
      <div
        className={
          entered ? 'hidden' : 'contents'
        }
      >

        <WelcomeScreen
          onEnter={() => {
            setEntered(true)
            setPaused(false)

            if (document.pointerLockElement) {
              lockElementRef.current =
                document.pointerLockElement
            }
          }}
        />

      </div>

    </div>
  )
}