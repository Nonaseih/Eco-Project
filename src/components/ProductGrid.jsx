/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:01:22
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { useStore } from "../context/StoreContext";
import { useState } from "react";
import Modal from "./Modal";
import { motion } from "framer-motion";

export default function ProductGrid() {
  const { filteredProducts, addToCart, toggleWishlist, wishlist } = useStore();
  const [modalId, setModalId] = useState(null);
  const closeModal = () => setModalId(null);

  return (
    <>
      <motion.section
        className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {filteredProducts.map((p) => (
          <motion.article
            key={p.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            whileHover={{ scale: 1.03, y: -4 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="bg-card rounded-xl shadow-surface p-3 flex flex-col gap-2 cursor-pointer"
          >
            <div
              onClick={() => setModalId(p.id)}
              className="h-40 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100"
            >
              <img src={p.image} alt={p.name} className="max-h-full max-w-full" />
            </div>
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm text-muted">{p.category}</p>
            <div className="flex justify-between items-center mt-auto">
              <span className="font-bold">${p.price.toFixed(2)}</span>
              <div className="flex gap-1">
                <button
                  onClick={() => addToCart(p.id)}
                  className="bg-primary text-white text-sm px-2 py-1 rounded-md"
                >
                  Add
                </button>
                <button
                  onClick={() => toggleWishlist(p.id)}
                  className="text-lg"
                >
                  {wishlist.includes(p.id) ? "♥" : "♡"}
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.section>
      {modalId && <Modal id={modalId} onClose={closeModal} />}
    </>
  );
}
