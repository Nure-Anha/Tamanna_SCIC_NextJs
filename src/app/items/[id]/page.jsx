"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

export default function ItemDetailsPage() {
  const { id } = useParams(); // get product id from URL
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/items`)
      .then((res) => {
        const foundItem = res.data.find(
          (product) => product.id.toString() === id
        );
        setItem(foundItem);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  if (!item) {
    return <p className="text-center mt-20">Product not found</p>;
  }

  return (
    <div className="p-10 min-h-screen bg-gray-50">
      <Link href="/items">
        <button className="mb-6 px-4 py-2 bg-[#249E94] text-white rounded-lg">
          ← Back to Products
        </button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-8 rounded-2xl shadow-xl">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-[400px] object-cover rounded-xl"
        />

        <div>
          <h1 className="text-4xl font-bold text-[#005461] mb-4">
            {item.name}
          </h1>

          <p className="text-3xl text-orange-500 font-semibold mb-6">
            ${item.price}
          </p>

          <p className="text-gray-600 mb-8">
            This is a high-quality product. More product description can go
            here. You can later load this from backend.
          </p>

          <div className="flex gap-4">
            <button className="px-6 py-3 bg-[#249E94] text-white rounded-lg">
              Add to Cart
            </button>
            <button className="px-6 py-3 border-2 border-[#0C7779] text-[#0C7779] rounded-lg hover:bg-[#0C7779] hover:text-white">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
