/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 15:43:44
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { useStore } from "../context/StoreContext";

export default function Modal({ id, onClose }) {
  const { products, addToCart, toggleWishlist, wishlist } = useStore();
  const p = products.find((x) => x.id === id);
  if (!p) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-xl shadow-surface p-4 max-w-2xl w-full flex flex-col md:flex-row gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
          <img src={p.image} alt={p.name} className="max-h-[60vh] max-w-full" />
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg">{p.name}</h3>
            <button onClick={onClose} className="text-lg">✖</button>
          </div>
          <p className="text-muted text-sm">{p.category}</p>
          <p className="text-xl font-semibold">${p.price.toFixed(2)}</p>
          <p className="text-sm text-muted">{p.desc}</p>

          <div className="flex gap-2 mt-auto">
            <button
              onClick={() => {
                addToCart(p.id);
                onClose();
              }}
              className="bg-primary text-white px-4 py-2 rounded-md"
            >
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(p.id)}
              className="border border-black/10 rounded-md px-4 py-2"
            >
              {wishlist.includes(p.id) ? "♥ Wishlisted" : "♡ Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
