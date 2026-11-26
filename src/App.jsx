import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import Pagination from "./components/Pagination";
import UsersList from "./components/UsersList";

export default function App() {
  const [activeTab, setActiveTab] = useState("products");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) throw new Error("Data fetch karne mein problem aayi!");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((item) => {
    const matchCategory = category === "all" || item.category === category;
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>🛒MS Shop  Store </h1>

      {/* Tab Switcher */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setActiveTab("products")}>Products</button>
        <button onClick={() => setActiveTab("users")}>Users</button>
      </div>

      {activeTab === "users" ? (
        <UsersList />
      ) : loading ? (
        <h2>⏳ Products load ho rahe hain...</h2>
      ) : error ? (
        <div style={{ color: "red" }}>
          <p>⚠️ Error: {error}</p>
          <button onClick={fetchProducts}>Dobara Try Karein</button>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
            <input
              type="text"
              placeholder="Product search karein..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {visibleProducts.length === 0 ? (
            <p>😕 Koi product nahi mila. Kuch aur search karein.</p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "15px",
              }}
            >
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}