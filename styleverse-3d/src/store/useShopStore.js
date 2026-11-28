import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useShopStore = create(
  persist(
    (set) => ({
      focusedProduct: null,
      selectedProduct: null,

      cart: [],
      cartOpen: false,
      checkoutOpen: false,

      setFocusedProduct: (product) =>
        set((state) =>
          state.focusedProduct === product
            ? state
            : { focusedProduct: product }
        ),

      setSelectedProduct: (product) =>
        set({ selectedProduct: product }),

      clearFocusedProduct: () =>
        set({ focusedProduct: null }),

      closeProduct: () =>
        set({ selectedProduct: null }),

      openCart: () =>
        set({ cartOpen: true }),

      closeCart: () =>
        set({ cartOpen: false }),

      openCheckout: () =>
        set({
          cartOpen: false,
          checkoutOpen: true,
        }),

      closeCheckout: () =>
        set({ checkoutOpen: false }),

      addToCart: (
        product,
        size,
        color,
        quantity = 1
      ) =>
        set((state) => {
          const cartId = [
            product.id,
            size,
            color.value || 'original',
          ].join('-')

          const existingItem = state.cart.find(
            (item) => item.cartId === cartId
          )

          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.cartId === cartId
                  ? {
                      ...item,
                      quantity:
                        item.quantity + quantity,
                    }
                  : item
              ),
            }
          }

          return {
            cart: [
              ...state.cart,
              {
                cartId,
                productId: product.id,
                name: product.name,
                price: product.price,
                model: product.model,
                image: product.image,
                size,
                color: color.value,
                colorName: color.name,
                quantity,
              },
            ],
          }
        }),

      removeFromCart: (cartId) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) => item.cartId !== cartId
          ),
        })),

      updateQuantity: (cartId, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.cartId === cartId
              ? {
                  ...item,
                  quantity: Math.max(
                    1,
                    Math.floor(quantity)
                  ),
                }
              : item
          ),
        })),

      clearCart: () => set({ cart: [] }),
    }),

    {
      name: 'styleverse-shopping-cart',

      partialize: (state) => ({
        cart: state.cart,
      }),
    }
  )
)

export default useShopStore