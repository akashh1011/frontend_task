"use client";
import React from "react";
import { useRouter } from "next/navigation"; // ✅ Import Next.js router
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import ImportExport from "./ImportExport";

export default function Header({
  categories = [],
  selectedCategory,
  onCategoryChange,
  query,
  onQueryChange,
  onRefresh,
}) {
  const router = useRouter(); // ✅ Initialize router

  return (
    <header className="flex items-center gap-4 p-4 bg-white rounded shadow-sm">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold">Products</h1>
          <span className="text-sm text-gray-500">
            Manage inventory and products
          </span>
        </div>
        <div className="flex gap-3 mt-3">
          <SearchBar value={query} onChange={onQueryChange} />
          <CategoryFilter
            categories={categories}
            value={selectedCategory}
            onChange={onCategoryChange}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => router.push("/products/new")} // ✅ Use router.push
          className="px-4 py-2 text-white bg-green-600 rounded hover:bg-green-700"
        >
          Add New Product
        </button>

        <ImportExport onDone={onRefresh} />
      </div>
    </header>
  );
}
