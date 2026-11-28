import { useEffect } from 'react'

import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag as BagIcon,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react'

import useShopStore from '../../store/useShopStore'
import { formatPrice } from '../../data/products'

export default function ShoppingBag({
  onClose,
  onCheckout,
}) {
  const cart = useShopStore((state) => state.cart)

  const removeFromCart = useShopStore(
    (state) => state.removeFromCart
  )

  const updateQuantity = useShopStore(
    (state) => state.updateQuantity
  )

  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.code === 'Escape') {
        onClose()
      }
    }

    window.addEventListener(
      'keydown',
      handleEscape
    )

    return () =>
      window.removeEventListener(
        'keydown',
        handleEscape
      )
  }, [onClose])

  return (
    <div className="absolute inset-0 z-50">

      {/* Background overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/35 backdrop-blur-sm"
      />

      {/* Shopping bag drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className="absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl"
      >

        {/* Header */}
        <header className="flex items-center justify-between border-b border-neutral-100 px-6 py-6">

          <div>
            <p className="text-[10px] font-medium tracking-[0.25em] text-neutral-400">
              STYLEVERSE
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Your shopping bag
            </h2>

            <p className="mt-1 text-xs text-neutral-500">
              {itemCount} items in your bag
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-neutral-100 hover:bg-neutral-200"
          >
            <X size={19} />
          </button>

        </header>

        {/* Product list */}
        <div className="flex-1 overflow-y-auto px-6">

          {cart.length === 0 ? (

            <div className="flex h-full flex-col items-center justify-center text-center">

              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100">
                <BagIcon size={30} strokeWidth={1.2} />
              </div>

              <h3 className="text-lg font-semibold">
                Your bag is empty
              </h3>

              <p className="mt-2 max-w-60 text-sm leading-relaxed text-neutral-500">
                Explore the showroom and discover your favourite styles.
              </p>

              <button
                onClick={onClose}
                className="mt-6 cursor-pointer rounded-xl bg-neutral-900 px-6 py-3 text-sm text-white"
              >
                Explore collection
              </button>

            </div>

          ) : (

            cart.map((item) => (

              <div
                key={item.cartId}
                className="flex gap-4 border-b border-neutral-100 py-6"
              >

                {/* Product image */}
                <div className="h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-[#f3f0eb]">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />

                </div>

                {/* Product information */}
                <div className="min-w-0 flex-1">

                  <div className="flex items-start justify-between gap-2">

                    <h3 className="text-sm font-semibold leading-relaxed">
                      {item.name}
                    </h3>

                    <button
                      onClick={() =>
                        removeFromCart(item.cartId)
                      }
                      aria-label={`Remove ${item.name}`}
                      className="cursor-pointer text-neutral-400 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                  <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">

                    <span
                      className="h-3 w-3 rounded-full border border-neutral-200"
                      style={{
                        background:
                          item.color || '#e5e5e5',
                      }}
                    />

                    {item.colorName}

                    <span>·</span>

                    Size {item.size}

                  </div>

                  <p className="mt-3 text-sm font-semibold">
                    {formatPrice(item.price)}
                  </p>

                  <div className="mt-4 flex items-center justify-between">

                    {/* Quantity controls */}
                    <div className="flex items-center rounded-lg border border-neutral-200">

                      <button
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(
                            item.cartId,
                            item.quantity - 1
                          )
                        }
                        className="flex h-8 w-8 cursor-pointer items-center justify-center disabled:opacity-30"
                      >
                        <Minus size={13} />
                      </button>

                      <span className="w-7 text-center text-xs font-medium">
                        {item.quantity}
                      </span>

                      <button
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(
                            item.cartId,
                            item.quantity + 1
                          )
                        }
                        className="flex h-8 w-8 cursor-pointer items-center justify-center"
                      >
                        <Plus size={13} />
                      </button>

                    </div>

                    <span className="text-sm font-semibold">
                      {formatPrice(
                        item.price * item.quantity
                      )}
                    </span>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

        {/* Order summary */}
        {cart.length > 0 && (

          <footer className="border-t border-neutral-100 bg-white p-6">

            <div className="flex justify-between text-sm">

              <span className="text-neutral-500">
                Subtotal
              </span>

              <span className="font-medium">
                {formatPrice(subtotal)}
              </span>

            </div>

            <div className="mt-3 flex justify-between text-sm">

              <span className="text-neutral-500">
                Delivery
              </span>

              <span className="text-neutral-600">
                Free
              </span>

            </div>

            <div className="my-5 h-px bg-neutral-100" />

            <div className="flex items-center justify-between">

              <span className="font-semibold">
                Total
              </span>

              <span className="text-2xl font-semibold">
                {formatPrice(subtotal)}
              </span>

            </div>

            <button
              onClick={onCheckout}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-neutral-900 py-4 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Proceed to checkout
              <ArrowRight size={17} />
            </button>

            <button
              onClick={onClose}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 text-xs text-neutral-500 hover:text-black"
            >
              <ArrowLeft size={14} />
              Continue shopping
            </button>

          </footer>

        )}

      </aside>

    </div>
  )
}