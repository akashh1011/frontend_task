"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    unit: "",
    category: "",
    brand: "",
    stock: 0,
    status: "In Stock",
    image: ""
  });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        alert("Product added successfully!");
        router.push("/"); // go back to product list
      } else {
        const err = await res.json();
        alert(err.message || "Failed to add product");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-xl p-6 mx-auto mt-10 bg-white rounded shadow">
      <h1 className="mb-4 text-2xl font-bold">Add New Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {["name","unit","category","brand","image"].map(field => (
          <div key={field}>
            <label className="block text-sm font-medium capitalize">{field}</label>
            <input
              type="text"
              required={field !== "image"}
              value={form[field]}
              onChange={(e)=>setForm({...form,[field]:e.target.value})}
              className="w-full px-3 py-2 mt-1 border rounded"
            />
          </div>
        ))}
        <div>
          <label className="block text-sm font-medium">Stock</label>
          <input
            type="number"
            value={form.stock}
            onChange={(e)=>setForm({...form,stock:Number(e.target.value)})}
            className="w-full px-3 py-2 mt-1 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select
            value={form.status}
            onChange={(e)=>setForm({...form,status:e.target.value})}
            className="w-full px-3 py-2 mt-1 border rounded"
          >
            <option>In Stock</option>
            <option>Out of Stock</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          {saving ? "Saving..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
