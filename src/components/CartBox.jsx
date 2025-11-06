/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 15:38:07
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { useStore } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";

export default function CartBox() {
  const { cart, removeFromCart } = useStore();
  const navigate = useNavigate();
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <aside className="hidden lg:block bg-card rounded-xl shadow-surface p-4 w-80 sticky top-32 self-start">
      <h4 className="font-semibold mb-3">Your Cart</h4>

      <div className="flex flex-col gap-2 max-h-[400px] overflow-auto">
        {cart.length === 0 && (
          <div className="text-muted text-center text-sm">Cart is empty</div>
        )}

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between text-sm border-b border-black/5 pb-1"
          >
            <div className="flex items-center gap-2">
              <img
                src={item.image}
                alt={item.name}
                className="w-10 h-10 object-cover rounded-md"
              />
              <div>
                <div className="font-semibold">{item.name}</div>
                <div className="text-muted">${item.price.toFixed(2)}</div>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-xs text-red-500 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between font-semibold">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button
        onClick={() => navigate("/checkout")}
        className="w-full mt-4 bg-primary text-white py-2 rounded-md hover:bg-blue-700"
      >
        Checkout
      </button>
    </aside>
  );
}
