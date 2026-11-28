import {
  ShoppingBag,
  Compass,
  ScanLine,
} from 'lucide-react'

import useShopStore from '../../store/useShopStore'

import { formatPrice } from '../../data/products'

export default function StoreHUD() {
  const focusedProduct = useShopStore(
    (state) => state.focusedProduct
  )

  const cart = useShopStore(
    (state) => state.cart
  )

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <div className="pointer-events-none absolute inset-0 z-20">

      {/* Top navigation */}
      <header className="flex items-center justify-between px-8 py-6">

        {/* Brand */}
        <div className="rounded-xl bg-white/90 px-5 py-3 shadow-sm backdrop-blur-md">

          <h1 className="text-lg font-semibold tracking-[0.2em]">
            STYLEVERSE
          </h1>

          <p className="text-[9px] tracking-widest text-neutral-500">
            VIRTUAL FASHION STORE
          </p>

        </div>

        {/* Shopping bag */}
        <div className="flex items-center gap-3 rounded-xl bg-white/90 px-5 py-4 shadow-sm">

          <ShoppingBag size={20} />

          <span className="text-sm">
            {cartCount}
          </span>

        </div>

      </header>

      {/* Dynamic crosshair */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

        <div
          className={`
            rounded-full border shadow-sm
            transition-all duration-200
            ${
              focusedProduct
                ? 'h-3 w-3 border-white bg-white'
                : 'h-2 w-2 border-neutral-500 bg-white/80'
            }
          `}
        />

      </div>

      {/* Product interaction card */}
      {focusedProduct && (
        <div className="absolute left-1/2 top-[57%] -translate-x-1/2">

          <div className="min-w-[290px] rounded-2xl border border-white/20 bg-neutral-950/90 p-4 text-white shadow-2xl backdrop-blur-xl">

            <div className="mb-3 flex items-center gap-2">

              <ScanLine
                size={13}
                className="text-neutral-400"
              />

              <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-neutral-400">
                {focusedProduct.collection}
              </span>

            </div>

            <div className="flex items-center justify-between gap-6">

              <div>

                <h2 className="text-sm font-medium">
                  {focusedProduct.name}
                </h2>

                <p className="mt-1 text-xs text-neutral-400">
                  {focusedProduct.selectedColorName}
                </p>

              </div>

              <span className="text-lg font-semibold">
                {formatPrice(focusedProduct.price)}
              </span>

            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3">

              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-xs font-semibold text-black">
                E
              </div>

              <span className="text-xs text-neutral-300">
                Inspect product
              </span>

            </div>

          </div>

        </div>
      )}

      {/* Bottom navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">

        <div className="flex items-center gap-5 whitespace-nowrap rounded-full bg-white/90 px-6 py-3 text-xs text-neutral-600 shadow-lg backdrop-blur-md">

          <Compass size={16} />

          <span>WASD — Move</span>

          <span className="h-4 w-px bg-neutral-300" />

          <span>Mouse — Look</span>

          <span className="h-4 w-px bg-neutral-300" />

          <span>ESC — Exit</span>

        </div>

      </div>

    </div>
  )
}