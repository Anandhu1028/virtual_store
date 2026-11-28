import { useEffect, useState } from 'react'

import {
  X,
  ArrowLeft,
  ArrowRight,
  CreditCard,
  CheckCircle2,
  ShoppingBag,
  ReceiptText,
  Download,
  ShieldCheck,
} from 'lucide-react'

import useShopStore from '../../store/useShopStore'
import { formatPrice } from '../../data/products'

export default function VirtualCheckout({
  onClose,
  onBack,
}) {
  const cart = useShopStore((state) => state.cart)

  const clearCart = useShopStore(
    (state) => state.clearCart
  )

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  })

  const [order, setOrder] = useState(null)

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )

  const count = cart.reduce(
    (total, item) => total + item.quantity,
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

  const updateField = (event) => {
    const { name, value } = event.target

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handlePlaceOrder = (event) => {
    event.preventDefault()

    if (cart.length === 0 || order) return

    const newOrder = {
      id: `SV-${crypto.randomUUID()
        .slice(0, 8)
        .toUpperCase()}`,

      date: new Date().toISOString(),

      customer: { ...customer },

      items: cart.map((item) => ({
        ...item,
      })),

      total: subtotal,

      quantity: count,

      paymentMethod: 'Demo Payment',

      status: 'Confirmed - Demo',
    }

    setOrder(newOrder)

    clearCart()
  }

  const downloadReceipt = () => {
    if (!order) return

    const content = [
      'STYLEVERSE',
      'VIRTUAL SHOPPING RECEIPT',
      '--------------------------------',
      `Order ID: ${order.id}`,
      `Date: ${new Date(
        order.date
      ).toLocaleString()}`,
      `Customer: ${order.customer.name}`,
      '',
      ...order.items.map(
        (item) =>
          `${item.name} | ${item.colorName} | Size ${item.size} | Qty ${item.quantity} | ${formatPrice(
            item.price * item.quantity
          )}`
      ),
      '',
      '--------------------------------',
      `Total: ${formatPrice(order.total)}`,
      'Payment: Simulated payment',
      'Status: Confirmed - Demo',
      '',
      'Thank you for shopping with STYLEVERSE.',
      'This is a demo receipt. No real payment was processed.',
    ].join('\n')

    const blob = new Blob([content], {
      type: 'text/plain;charset=utf-8',
    })

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')

    link.href = url
    link.download = `${order.id}-receipt.txt`

    document.body.appendChild(link)

    link.click()
    link.remove()

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    )
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-neutral-800'

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Virtual checkout"
        className="max-h-[94dvh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
      >

        {/* Header */}
        <header className="flex items-center justify-between border-b border-neutral-100 px-6 py-5">

          <div>
            <p className="text-[10px] tracking-[0.25em] text-neutral-400">
              STYLEVERSE
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              {order
                ? 'Order confirmation'
                : 'Virtual checkout'}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close checkout"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-neutral-100 hover:bg-neutral-200"
          >
            <X size={19} />
          </button>

        </header>

        {order ? (

          /* Order success */
          <div className="mx-auto max-w-xl px-6 py-12 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">

              <CheckCircle2
                size={42}
                strokeWidth={1.5}
              />

            </div>

            <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-neutral-400">
              Order successfully placed
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Thank you for shopping.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-neutral-500">
              Your virtual order has been confirmed.
              We hope you enjoyed the STYLEVERSE
              shopping experience.
            </p>

            <div className="mt-8 rounded-2xl border border-neutral-200 p-6 text-left">

              <div className="flex items-center gap-3">

                <ReceiptText size={21} />

                <h3 className="font-semibold">
                  Order details
                </h3>

              </div>

              <div className="mt-6 space-y-4 text-sm">

                <div className="flex justify-between">
                  <span className="text-neutral-500">
                    Order ID
                  </span>
                  <span className="font-medium">
                    {order.id}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">
                    Customer
                  </span>
                  <span>{order.customer.name}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">
                    Total items
                  </span>
                  <span>{order.quantity}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">
                    Payment
                  </span>
                  <span>Demo payment</span>
                </div>

                <div className="h-px bg-neutral-100" />

                <div className="flex items-center justify-between">

                  <span className="font-semibold">
                    Order total
                  </span>

                  <span className="text-xl font-semibold">
                    {formatPrice(order.total)}
                  </span>

                </div>

              </div>

            </div>

            <button
              onClick={downloadReceipt}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-200 py-3.5 text-sm font-medium hover:bg-neutral-50"
            >
              <Download size={17} />
              Download receipt
            </button>

            <button
              onClick={onClose}
              className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neutral-900 py-4 text-sm font-medium text-white"
            >
              Continue exploring
              <ArrowRight size={17} />
            </button>

            <p className="mt-5 text-xs text-neutral-400">
              This is a simulated order.
              No real payment has been processed.
            </p>

          </div>

        ) : (

          /* Checkout form */
          <form
            onSubmit={handlePlaceOrder}
            className="grid md:grid-cols-[1.1fr_0.9fr]"
          >

            {/* Customer information */}
            <section className="p-6 md:p-8">

              <p className="text-[10px] tracking-[0.2em] text-neutral-400">
                STEP 01
              </p>

              <h3 className="mt-2 text-xl font-semibold">
                Customer information
              </h3>

              <div className="mt-6 space-y-5">

                <label className="block text-xs font-medium">

                  Full name

                  <input
                    required
                    name="name"
                    autoComplete="name"
                    value={customer.name}
                    onChange={updateField}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />

                </label>

                <label className="block text-xs font-medium">

                  Email address

                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={customer.email}
                    onChange={updateField}
                    placeholder="Enter your email"
                    className={inputClass}
                  />

                </label>

                <label className="block text-xs font-medium">

                  Phone number

                  <input
                    required
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={customer.phone}
                    onChange={updateField}
                    placeholder="Enter phone number"
                    className={inputClass}
                  />

                </label>

                <label className="block text-xs font-medium">

                  Delivery address

                  <textarea
                    required
                    rows={3}
                    name="address"
                    autoComplete="street-address"
                    value={customer.address}
                    onChange={updateField}
                    placeholder="Enter delivery address"
                    className={`${inputClass} resize-none`}
                  />

                </label>

              </div>

              {/* Payment method */}
              <div className="mt-8">

                <p className="text-[10px] tracking-[0.2em] text-neutral-400">
                  STEP 02
                </p>

                <h3 className="mt-2 text-lg font-semibold">
                  Payment method
                </h3>

                <div className="mt-4 flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-50 p-4">

                  <CreditCard size={23} />

                  <div className="flex-1">

                    <p className="text-sm font-medium">
                      Demo payment
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                      No real payment required
                    </p>

                  </div>

                  <CheckCircle2 size={18} />

                </div>

              </div>

            </section>

            {/* Order summary */}
            <section className="bg-[#f8f7f4] p-6 md:p-8">

              <div className="flex items-center justify-between">

                <h3 className="text-xl font-semibold">
                  Order summary
                </h3>

                <ShoppingBag size={21} />

              </div>

              <p className="mt-2 text-xs text-neutral-500">
                {count} items in your order
              </p>

              <div className="mt-6 max-h-80 space-y-5 overflow-y-auto">

                {cart.map((item) => (

                  <div
                    key={item.cartId}
                    className="flex gap-3"
                  >

                    <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-white">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain"
                      />

                    </div>

                    <div className="flex-1">

                      <p className="text-sm font-medium">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-neutral-500">
                        {item.colorName} · Size {item.size}
                      </p>

                      <p className="mt-2 text-xs text-neutral-500">
                        Quantity: {item.quantity}
                      </p>

                    </div>

                    <span className="text-sm font-semibold">
                      {formatPrice(
                        item.price * item.quantity
                      )}
                    </span>

                  </div>

                ))}

              </div>

              <div className="my-6 h-px bg-neutral-200" />

              <div className="space-y-4 text-sm">

                <div className="flex justify-between">

                  <span className="text-neutral-500">
                    Subtotal
                  </span>

                  <span>
                    {formatPrice(subtotal)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-neutral-500">
                    Delivery
                  </span>

                  <span>Free</span>

                </div>

              </div>

              <div className="my-6 h-px bg-neutral-200" />

              <div className="flex items-center justify-between">

                <span className="font-semibold">
                  Total
                </span>

                <span className="text-3xl font-semibold tracking-tight">
                  {formatPrice(subtotal)}
                </span>

              </div>

              <button
                type="submit"
                disabled={cart.length === 0}
                className="mt-7 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-neutral-900 py-4 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-40"
              >
                Place order
                <ArrowRight size={17} />
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">

                <ShieldCheck size={15} />

                Simulated checkout

              </div>

              <button
                type="button"
                onClick={onBack}
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 text-xs text-neutral-500 hover:text-black"
              >
                <ArrowLeft size={15} />
                Back to shopping bag
              </button>

            </section>

          </form>

        )}

      </div>

    </div>
  )
}