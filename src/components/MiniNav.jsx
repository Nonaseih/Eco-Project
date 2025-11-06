/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 16:09:34
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function MiniNav() {
  const [fixed, setFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => setFixed(window.scrollY > 120);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className={`flex items-center gap-4 px-6 py-3 border-b border-black/10 transition-all ${
        fixed ? "sticky top-14 bg-card/90 backdrop-blur-md shadow-md" : "bg-bg"
      }`}
    >
      <div className="flex items-center gap-3 text-sm">
        <button className="border px-3 py-1 rounded-md hover:bg-primary hover:text-white transition">
          Show All
        </button>
        <button className="border px-3 py-1 rounded-md hover:bg-primary hover:text-white transition">
          On Sale
        </button>
        <button className="border px-3 py-1 rounded-md hover:bg-primary hover:text-white transition">
          Under $100
        </button>
      </div>

      <div className="ml-auto flex items-center gap-2 text-sm">
        <label htmlFor="sort" className="font-medium">
          Sort:
        </label>
        <select
          id="sort"
          className="border rounded-md px-2 py-1 text-sm bg-card focus:ring-2 focus:ring-primary"
        >
          <option>Default</option>
          <option>Price: Low → High</option>
          <option>Price: High → Low</option>
          <option>A → Z</option>
        </select>
      </div>
    </motion.nav>
  );
}
