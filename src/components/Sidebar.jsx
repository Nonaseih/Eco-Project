/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/11/2025 - 15:43:20
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/11/2025
    * - Author          : fortu
    * - Modification    : 
**/
import { useStore } from "../context/StoreContext";

export default function Sidebar() {
  const { products, category, setCategory } = useStore();
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <aside className="hidden md:block bg-card rounded-xl shadow-surface p-4 w-56 sticky top-32 self-start">
      <h4 className="font-semibold mb-2">Categories</h4>
      <div className="flex flex-col gap-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`text-left px-2 py-1 rounded-md ${
              category === cat ? "bg-primary text-white" : "hover:bg-primary/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </aside>
  );
}
