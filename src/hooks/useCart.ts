import { useReducer, useMemo } from "react"

import {
  Product,
  CartItem
} from "../types/producto"

type CartState = {
  items: CartItem[]
}

type CartAction =
  | { type: "ADD"; payload: Product }
  | { type: "INCREASE"; payload: string }
  | { type: "DECREASE"; payload: string }
  | { type: "SET_QTY"; payload: { id: string; quantity: number } }
  | { type: "REMOVE"; payload: string }
  | { type: "CLEAR" }

// ======================================================
// REDUCER
// ======================================================

function cartReducer(
  state: CartState,
  action: CartAction
): CartState {

  switch (action.type) {

    case "ADD": {

      const existing = state.items.find(
        item => item.id === action.payload.name
      )

      if (existing) {

        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.name
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }

      }

      const newItem: CartItem = {
        id:           action.payload.name,
        name:         action.payload.name,
        code:         action.payload.code,
        price:        action.payload.price,
        quantity:     1,
        formaPago:    "",
        // IVA / ICE
        iva:          action.payload.iva          ?? "NO",
        aplicaIce:    action.payload.aplicaIce    ?? "NO",
        iceTipo:      action.payload.iceTipo      ?? "",
        icePorcentaje:action.payload.icePorcentaje ?? "",
        iceValor:     action.payload.iceValor      ?? "",
        iceUnidad:    action.payload.iceUnidad     ?? "",
        azucarGramos: action.payload.azucarGramos  ?? "",
        volumen:      action.payload.volumen       ?? "",
      }

      return {
        ...state,
        items: [...state.items, newItem]
      }

    }

    case "INCREASE":

      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

    case "DECREASE":

      return {
        ...state,
        items: state.items
          .map(item =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter(item => item.quantity > 0)
      }

    case "SET_QTY":

      return {
        ...state,
        items: state.items
          .map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: action.payload.quantity }
              : item
          )
          .filter(item => item.quantity > 0)
      }

    case "REMOVE":

      return {
        ...state,
        items: state.items.filter(
          item => item.id !== action.payload
        )
      }

    case "CLEAR":

      return { items: [] }

    default:
      return state

  }

}

// ======================================================
// HOOK
// ======================================================

export function useCart() {

  const [state, dispatch] = useReducer(cartReducer, {
    items: []
  })

  // ======================================================
  // TOTALES
  // ======================================================

  const subtotal = useMemo(() => {

    return state.items.reduce(
      (acc, item) =>
        acc + item.price * item.quantity,
      0
    )

  }, [state.items])

  const total = subtotal

  // ======================================================
  // VALIDACIONES (estilo WinForms)
  // ======================================================

  const validarFactura = (
    cedulaCliente: string,
    formaPago: string,
    comentario: string
  ) => {

    const errores: string[] = []

    if (state.items.length === 0)
      errores.push("Debe ingresar productos.")

    if (!cedulaCliente?.trim())
      errores.push("Debe ingresar cliente.")

    if (!formaPago?.trim())
      errores.push("Debe seleccionar forma de pago.")

    if (!comentario?.trim())
      errores.push("El comentario no puede estar vacío.")

    return errores

  }

  // ======================================================
  // EXPORT
  // ======================================================

  return {

    // estado
    cart: state.items,

    // operaciones
    addToCart: (product: Product) =>
      dispatch({ type: "ADD", payload: product }),

    increaseQuantity: (id: string) =>
      dispatch({ type: "INCREASE", payload: id }),

    decreaseQuantity: (id: string) =>
      dispatch({ type: "DECREASE", payload: id }),

    setQuantity: (id: string, quantity: number) =>
      dispatch({
        type: "SET_QTY",
        payload: { id, quantity }
      }),

    removeFromCart: (id: string) =>
      dispatch({ type: "REMOVE", payload: id }),

    clearCart: () =>
      dispatch({ type: "CLEAR" }),

    // cálculos
    subtotal,
    total,

    // validación
    validarFactura

  }

}