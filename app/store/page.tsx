"use client";

import { useEffect, useState, useMemo } from "react";
import { getSupabase } from "@/app/lib/supabase"; // Apna path check kar lena
import Link from "next/link";

export default function StorePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filter States
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await getSupabase ()
        .from("products")
        .select("*")
        .order("id", { ascending: false });

      if (!error && data) {
        setProducts(data);
      }
      setIsLoading(false);
    };
    fetchProducts();
  }, []);

  // Categories nikalne ke liye
  const categories = useMemo(() => {
    const cats = products.map((p) => p.category).filter(Boolean);
    return ["All", ...Array.from(new Set(cats))];
  }, [products]);

  // Filter aur Sort ka logic
  const filteredProducts = useMemo(() => {
    let result = products;

    // 1. Search filter
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // 2. Category filter
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // 3. Sort logic
    if (sortBy === "low") {
      result = [...result].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "high") {
      result = [...result].sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [products, search, activeCategory, sortBy]);

  return (
    <div className="min-h-screen bg-[#f8faf9] py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-sm font-bold text-[#087f70] hover:underline mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-black text-[#17382f]">MintAI Store</h1>
          <p className="text-gray-500 mt-2">Explore our curated collection of health, beauty, and wellness products.</p>
        </div>

        {/* TOOLBAR: Search, Category, Sort */}
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          
          {/* Search */}
          <div className="flex items-center gap-2 w-full md:w-1/3 bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-gray-400">🔍</span>
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent w-full outline-none text-sm font-medium text-gray-700"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-sm font-bold text-gray-500 whitespace-nowrap">Sort by:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-gray-50 rounded-xl px-4 py-3 outline-none text-sm font-bold text-[#17382f] cursor-pointer"
            >
              <option value="default">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* CATEGORY PILLS */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-4 scrollbar-hide">
          {categories.map((cat: any) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat
                  ? "bg-[#087f70] !text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#087f70] hover:text-[#087f70]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="text-center py-20 text-gray-500">Loading products...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <span className="text-4xl mb-4 block">🛒</span>
            <h3 className="text-lg font-bold text-gray-700">No products found</h3>
            <p className="text-sm text-gray-500 mt-1">Try changing your search or category.</p>
            <button 
              onClick={() => { setSearch(""); setActiveCategory("All"); setSortBy("default"); }}
              className="mt-4 text-[#087f70] font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
                
                {/* Image */}
                <div className="relative h-56 bg-gray-50 flex items-center justify-center p-4">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=No+Image'; }} 
                    />
                  ) : (
                    <span className="text-4xl text-gray-300">📦</span>
                  )}
                  {product.discount && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
                      {product.discount}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1">{product.category || "Health"}</p>
                  <h3 className="text-sm font-bold text-[#17382f] line-clamp-2 leading-tight">{product.name}</h3>
                  
                  <div className="mt-auto pt-4 flex items-end gap-2">
                    <span className="text-xl font-black text-[#087f70]">₹{product.price}</span>
                    {product.originalprice && (
                      <span className="text-sm text-gray-400 line-through mb-1">₹{product.originalprice}</span>
                    )}
                  </div>
                  
                  <a 
                    href={product.link || "#"} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-4 w-full rounded-xl bg-[#087f70] py-2.5 text-center text-sm font-bold !text-white hover:bg-[#066b5e] transition"
                  >
                    Buy Now →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}