import type {OrderItem} from "../types"
import { formatCurrency } from "../helpers"
import type { OrderActions } from "../reducers/order-reducer"

type OrderContentsProps = {
    order: OrderItem[],
    dispatch: React.ActionDispatch<[action: OrderActions]>
}

export default function OrderContents({order, dispatch}: OrderContentsProps) {
  return (
    <div>
        <h2 className="font-black text-4xl">Consumo</h2>
        <div className="space-y-3 mt-10">
            {order.map(item => (
                    <div 
                        key={item.id}
                        className="flex justify-between items-center border-2 border-teal-200 p-3 rounded-lg"
                        >
                        <div>
                            <p className="text-leg">
                            {item.name} - {formatCurrency(item.price)}
                        </p>
                        <p className="font-black">
                            Cantidad: {item.quantity} - {formatCurrency(item.price*item.quantity)}
                        </p>
                        </div>

                        <button 
                            className="bg-red-600 h-8 w-8 rounded-full text-white font-black cursor-pointer"
                            onClick={() => dispatch({type: 'remove-item', payload: {id: item.id}})}
                        >
                            X
                        </button>
                    </div>
                    
                ))
             }
        </div>

    </div>
  )
}
