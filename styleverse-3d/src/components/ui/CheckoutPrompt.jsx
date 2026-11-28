import { ShoppingBag } from 'lucide-react'
import useShopStore from '../../store/useShopStore'
import { formatPrice } from '../../data/products'

export default function CheckoutPrompt() {
  const cart = useShopStore((state) => state.cart)

  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  )

  return (
    <div className="pointer-events-none absolute left-1/2 top-[57%] z-30 w-[340px] max-w-[90vw] -translate-x-1/2 rounded-2xl border border-white/10 bg-neutral-950/90 p-5 text-white shadow-2xl backdrop-blur-xl">

      <p className="text-[10px] tracking-[0.22em] text-neutral-400">
        STYLEVERSE / CHECKOUT
      </p>

      <div className="mt-4 flex items-center gap-3">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
          <ShoppingBag size={20} />
        </div>

        <div className="flex-1">

          <h3 className="text-sm font-semibold">
            {count > 0
              ? 'Ready to checkout?'
              : 'Your bag is empty'}
          </h3>

          <p className="mt-1 text-xs text-neutral-400">
            {count} items in your bag
          </p>

        </div>

        <span className="text-lg font-semibold">
          {formatPrice(total)}
        </span>

      </div>

      <div className="my-4 h-px bg-white/10" />

      <div className="flex items-center gap-3">

        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-xs font-semibold text-black">
          E
        </span>

        <span className="text-xs text-neutral-200">
          {count > 0
            ? 'Proceed to checkout'
            : 'View shopping bag'}
        </span>

      </div>

    </div>
  )
}