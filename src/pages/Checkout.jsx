/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 15:45:37
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, removeFromCart } = useStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    payment: "card",
    notes: "",
  });
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cart.length) return alert("Your cart is empty!");
    setSuccess(true);
    setTimeout(() => {
      localStorage.removeItem("cart_v1");
      navigate("/");
      window.location.reload();
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-blue-600 text-white flex justify-between items-center px-6 py-4 sticky top-0 z-40">
        <div className="text-lg font-bold">sHoPiFy</div>
        <button
          onClick={() => navigate("/")}
          className="border border-white/30 px-3 py-1.5 rounded-md"
        >
          ← Back to Shop
        </button>
      </header>

      {/* Main */}
      <main className="flex flex-col md:grid md:grid-cols-[1fr_0.9fr] gap-8 max-w-5xl mx-auto bg-card rounded-xl shadow-surface p-6 mt-8 mb-8">
        {/* Left: Shipping & Payment */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Shipping & Payment</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div>
              <label className="font-medium block mb-1">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2 bg-bg"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="font-medium block mb-1">Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2 bg-bg"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="font-medium block mb-1">Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2 bg-bg"
                placeholder="123 Main Street"
              />
            </div>

            <div>
              <label className="font-medium block mb-1">City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2 bg-bg"
                placeholder="Lagos"
              />
            </div>

            <div>
              <label className="font-medium block mb-1">Payment Method</label>
              <select
                name="payment"
                value={form.payment}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2 bg-bg"
              >
                <option value="card">💳 Credit / Debit Card</option>
                <option value="transfer">🏦 Bank Transfer</option>
                <option value="cod">💵 Cash on Delivery</option>
              </select>
            </div>

            <div>
              <label className="font-medium block mb-1">Additional Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 bg-bg min-h-[80px]"
                placeholder="Leave a note or delivery instruction"
              />
            </div>

            <button
              type="submit"
              className="bg-primary text-white py-3 rounded-md font-medium hover:bg-blue-700"
            >
              Place Order
            </button>
          </form>

          {success && (
            <div className="mt-4 bg-accent text-white text-center py-3 rounded-md font-medium animate-fade-in">
              ✅ Order placed successfully! You’ll receive a confirmation email.
            </div>
          )}

          <div className="flex justify-center mt-6 gap-3 text-sm text-muted flex-wrap">
            <span>🔒 Secure Payment</span>
            <span>🚚 Fast Delivery</span>
            <span>💬 24/7 Support</span>
          </div>
        </section>

        {/* Right: Cart Summary */}
        <aside className="border-t md:border-t-0 md:border-l border-black/10 pt-6 md:pt-0 md:pl-6">
          <h2 className="text-xl font-semibold mb-4">Your Order</h2>
          <div className="flex flex-col gap-3 max-h-[400px] overflow-auto">
            {cart.length === 0 && (
              <div className="text-muted text-sm text-center">Your cart is empty.</div>
            )}
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center border-b border-black/5 pb-2">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-md"
                  />
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-muted">Qty: {item.quantity}</div>
                  </div>
                </div>
                <div className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between font-semibold text-lg">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {cart.length > 0 && (
            <button
              onClick={() => cart.forEach((i) => removeFromCart(i.id))}
              className="mt-3 w-full border border-red-400 text-red-500 py-2 rounded-md text-sm hover:bg-red-50"
            >
              Clear Cart
            </button>
          )}
        </aside>
      </main>

      {/* Footer */}
      <footer className="text-center text-muted py-4 text-sm">
        © 2025 Shopify Clone — Built with 💙 for demo purposes.
      </footer>
    </div>
  );
}
