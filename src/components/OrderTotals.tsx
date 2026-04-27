import { formatCurrency } from "../helpers"
import type { OrderActions } from "../reducers/order-reducer"
import type { OrderItem } from "../types"
import { useMemo } from "react" //Otra opcion a useMemo es usar useCallback

type OrderTotalsProps = {
    order: OrderItem[],
    tip: number,
    dispatch: React.ActionDispatch<[action: OrderActions]>

}

export default function OrderTotals({order, tip,dispatch}: OrderTotalsProps) {

    const subtotalAmount = useMemo(() => order.reduce((total,item) => total + (item.quantity*item.price),0 ), [order])
    const tipAmount = useMemo(() => subtotalAmount*tip, [tip, order]) //UseMemo hace que se calcule cuando cambia el tip u order
    const totalAmount= useMemo(() => tipAmount + subtotalAmount, [tip, order])
  return (
    <>
        <div className="space-y-3">
            <h2 className="font-black text-2xl">Totales y Propinas</h2>
            <p>Subtotal a pagar: {''}
                <span className="font-bold">{formatCurrency(subtotalAmount)}</span>
            </p>
            <p>Propina: {''}
                <span className="font-bold">{formatCurrency(tipAmount)}</span>
            </p>
            <p>Total a pagar: {''}
                <span className="font-bold">{formatCurrency(totalAmount)}</span>
            </p>

        </div>

        <button
            className="w-full bg-black p-3 uppercase text-white cursor-pointer font-semibold mt-10 disabled:opacity-10"
            disabled={totalAmount===0}
            onClick={() => dispatch({type: 'place-order'})}
            >
            Guardar Orden
        </button>
    </>
  )
}
