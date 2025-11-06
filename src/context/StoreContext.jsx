/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 15:42:47
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import productsData from "../data/products";

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [products] = useState(productsData);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart_v1")) || []);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("wish_v1")) || []);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => localStorage.setItem("cart_v1", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("wish_v1", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const addToCart = (id, qty = 1) => {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing) return prev.map(i => i.id === id ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, { ...prod, quantity: qty }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const toggleWishlist = (id) => setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  // Filter + Sort
  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (category !== "All") list = list.filter(p => p.category === category);
    if (search.trim()) {
      const s = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(s) || p.desc.toLowerCase().includes(s));
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, category, search, sort]);

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        theme,
        toggleTheme,
        addToCart,
        removeFromCart,
        toggleWishlist,
        filteredProducts,
        category,
        setCategory,
        search,
        setSearch,
        sort,
        setSort
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
