import { useEffect, useState } from 'react'

import {
  X,
  Minus,
  Plus,
  ShoppingBag,
  Check,
  ArrowLeft,
  Rotate3D,
} from 'lucide-react'

import ProductPreview from '../products/ProductPreview'
import useShopStore from '../../store/useShopStore'
import { formatPrice } from '../../data/products'

export default function ProductDetails({
  product,
  onClose,
}) {
  const [size, setSize] = useState(null)

  const [color, setColor] = useState(
    product.colors.find(
      (item) => item.value === product.selectedColor
    ) || {
      name: product.selectedColorName || 'Original',
      value: product.selectedColor ?? null,
    }
  )

  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  const addToCart = useShopStore(
    (state) => state.addToCart
  )

  const discount = Math.round(
    (1 - product.price / product.originalPrice) * 100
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

    return () => {
      window.removeEventListener(
        'keydown',
        handleEscape
      )
    }
  }, [onClose])

  const handleAddToBag = () => {
    if (!size) {
      setError('Please select your size.')
      return
    }

    addToCart(
      product,
      size,
      color,
      quantity
    )

    setError('')
    setAdded(true)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm md:p-8"
    >

      <div className="flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Modal header */}
        <header className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">

          <div>

            <h2 className="text-sm font-semibold tracking-[0.2em]">
              STYLEVERSE
            </h2>

            <p className="mt-1 text-[9px] uppercase tracking-widest text-neutral-400">
              Product experience
            </p>

          </div>

          <button
            onClick={onClose}
            aria-label="Close product details"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200"
          >
            <X size={19} />
          </button>

        </header>

        {/* Main content */}
        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-2">

          {/* Left: 3D preview */}
          <div className="min-h-[340px] p-5 md:min-h-[540px] md:p-6">

            <ProductPreview
              product={product}
              color={color.value}
            />

          </div>

          {/* Right: Product information */}
          <div className="px-6 pb-6 pt-2 md:px-8 md:py-8">

            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
              {product.collection}
            </p>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-900">
              {product.name}
            </h1>

            <p className="mt-2 text-xs text-neutral-400">
              Product code: {product.id}
            </p>

            {/* Pricing */}
            <div className="mt-5 flex flex-wrap items-center gap-3">

              <span className="text-3xl font-semibold tracking-tight">
                {formatPrice(product.price)}
              </span>

              <span className="text-sm text-neutral-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>

              {discount > 0 && (
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                  {discount}% OFF
                </span>
              )}

            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              {product.description}
            </p>

            <div className="my-6 h-px bg-neutral-100" />

            {/* Colour selection */}
            <div>

              <div className="mb-3 flex items-center justify-between">

                <h3 className="text-xs font-semibold uppercase tracking-wider">
                  Colour
                </h3>

                <span className="text-xs text-neutral-500">
                  {color.name}
                </span>

              </div>

              <div className="flex flex-wrap gap-3">

                {product.colors.map((item) => (
                  <button
                    key={item.name}
                    title={item.name}
                    aria-label={item.name}
                    aria-pressed={
                      color.value === item.value
                    }
                    onClick={() => {
                      setColor(item)
                      setAdded(false)
                    }}
                    className={`
                      flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border p-1 transition
                      ${
                        color.value === item.value
                          ? 'border-neutral-900'
                          : 'border-neutral-200 hover:border-neutral-500'
                      }
                    `}
                  >

                    <span
                      className="h-full w-full rounded-full border border-black/5"
                      style={{
                        background:
                          item.value ||
                          'linear-gradient(135deg, #e5e5e5 50%, #a3a3a3 50%)',
                      }}
                    />

                  </button>
                ))}

              </div>

            </div>

            {/* Size selection */}
            <div className="mt-6">

              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider">
                Select size
              </h3>

              <div className="flex flex-wrap gap-2">

                {product.sizes.map((item) => (
                  <button
                    key={item}
                    aria-pressed={size === item}
                    onClick={() => {
                      setSize(item)
                      setError('')
                      setAdded(false)
                    }}
                    className={`
                      h-11 min-w-12 cursor-pointer rounded-lg border px-3 text-sm font-medium transition
                      ${
                        size === item
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-200 bg-white hover:border-neutral-900'
                      }
                    `}
                  >
                    {item}
                  </button>
                ))}

              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-2 text-xs text-red-600"
                >
                  {error}
                </p>
              )}

            </div>

            {/* Quantity */}
            <div className="mt-6 flex items-center justify-between">

              <h3 className="text-xs font-semibold uppercase tracking-wider">
                Quantity
              </h3>

              <div className="flex items-center rounded-lg border border-neutral-200">

                <button
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => {
                    setQuantity((value) =>
                      Math.max(1, value - 1)
                    )
                    setAdded(false)
                  }}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center disabled:opacity-30"
                >
                  <Minus size={15} />
                </button>

                <span className="w-8 text-center text-sm font-medium">
                  {quantity}
                </span>

                <button
                  aria-label="Increase quantity"
                  onClick={() => {
                    setQuantity((value) =>
                      value + 1
                    )
                    setAdded(false)
                  }}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center"
                >
                  <Plus size={15} />
                </button>

              </div>

            </div>

            {/* Add to bag */}
            <button
              onClick={handleAddToBag}
              disabled={added}
              className={`
                mt-6 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl py-4 text-sm font-medium text-white transition
                ${
                  added
                    ? 'bg-emerald-700'
                    : 'bg-neutral-900 hover:bg-neutral-800'
                }
              `}
            >

              {added ? (
                <>
                  <Check size={18} />
                  Added to your bag
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  Add to bag —{' '}
                  {formatPrice(
                    product.price * quantity
                  )}
                </>
              )}

            </button>

            {/* Product specifications */}
            <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-neutral-50 p-4">

              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400">
                  Material
                </p>

                <p className="mt-1 text-xs font-medium">
                  {product.material}
                </p>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400">
                  Fit
                </p>

                <p className="mt-1 text-xs font-medium">
                  {product.fit}
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Footer */}
        <footer className="flex items-center justify-between border-t border-neutral-100 px-6 py-4">

          <button
            onClick={onClose}
            className="flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-600 hover:text-black"
          >
            <ArrowLeft size={15} />
            Continue exploring
          </button>

          <div className="flex items-center gap-2 text-[10px] text-neutral-400">

            <Rotate3D size={15} />
            Virtual shopping experience

          </div>

        </footer>

      </div>

    </div>
  )
}