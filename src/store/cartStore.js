import { create } from 'zustand'

const STORAGE_KEY = 'mini-shop-cart'

// Read the saved items safely: missing, corrupted or wrong-shaped data -> []
function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (i) => i && typeof i.id === 'number' && typeof i.price === 'number' && i.quantity >= 1,
    )
  } catch {
    return []
  }
}

export const useCartStore = create((set) => ({
  items: loadItems(),

  addItem: (product) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === product.id)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
          ),
        }
      }
      return {
        items: [
          ...state.items,
          { id: product.id, title: product.title, price: product.price, quantity: 1 },
        ],
      }
    }),

  removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

  setQuantity: (id, quantity) =>
    set((state) => ({
      items:
        quantity < 1
          ? state.items.filter((i) => i.id !== id)
          : state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
    })),

  clear: () => set({ items: [] }),
}))

// Persistence from OUTSIDE React: save whenever the items change
useCartStore.subscribe((state, prevState) => {
  if (state.items === prevState.items) return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
  } catch {
    // storage full or disabled: the cart still works for this visit
  }
})

// Derived values are computed from items, never stored
export const selectItemCount = (state) => state.items.reduce((n, i) => n + i.quantity, 0)
export const selectTotal = (state) => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
