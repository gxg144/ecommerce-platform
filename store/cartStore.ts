// store/cartStore.ts
import { create } from "zustand"

interface Product {
  id: string
  name: string
  price: number
  image?: string
  quantity?: number
}

interface CartState {
  items: Product[]
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

export const useCart = create<CartState>((set) => ({
  items: [],
  isOpen: false,

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  addItem: (product: Product) =>
    set((state) => ({
      items: [...state.items, product],
      isOpen: true
    })),

  removeItem: (id: string) =>
    set((state) => ({
      items: state.items.filter((i: Product) => i.id !== id)
    })),

  clearCart: () => set({ items: [] }),
}))