/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:09:16
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { ShoppingCart, Heart, Moon, Sun } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Header() {
  const { cart, wishlist } = useStore();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [scrolled, setScrolled] = useState(false);
  const controls = useAnimation();

  // Animate on mount
  useEffect(() => {
    controls.start({
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    });
  }, [controls]);

  // Scroll listener for shrink effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.body.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={controls}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-primary/95 backdrop-blur-md py-3 shadow-lg" : "bg-gradient-to-r from-primary to-blue-600 py-4"
      } text-white`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        {/* Brand */}
        <motion.div
          className="font-bold text-lg tracking-wide"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          sHoPiFy
        </motion.div>

        {/* Search Bar (fade in later) */}
        <motion.div
          className="hidden md:block flex-1 mx-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-3 py-2 rounded-md text-sm text-black"
          />
        </motion.div>

        {/* Actions */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={toggleTheme}
            className="bg-white/10 rounded-md p-2 hover:bg-white/20 transition"
            title="Toggle theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <div className="relative">
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-xs font-bold rounded-full px-1.5">
                {wishlist.length}
              </span>
            )}
          </div>

          <div className="relative">
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-xs font-bold rounded-full px-1.5">
                {cart.length}
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
