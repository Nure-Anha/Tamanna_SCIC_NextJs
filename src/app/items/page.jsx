"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

const Items = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/items`)
      .then(res => setItems(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-[#005461]">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map(item => (
          <div
            key={item.id}
            className="card bg-white shadow-xl hover:shadow-2xl hover:scale-105 transition-transform duration-300 rounded-2xl overflow-hidden h-[500px] flex flex-col"
          >
            <figure className="relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-80 h-60 object-cover"
              />
            </figure>

            <div className="card-body flex-1 flex flex-col justify-between mt-10 p-5">
              <div>
                <h2 className="card-title text-[#005461] text-xl text-center">{item.name}</h2>
                <p className="text-orange-500 text-2xl font-semibold mt-2 text-center">BDT {item.price}</p>
              </div>

              <div className="card-actions justify-between mt-4">
                <Link href={`/items/${item.id}`}>
                  <button className="btn btn-sm bg-[#249E94] hover:bg-[#3BC1A8] text-white font-bold px-6 py-2 rounded-lg shadow-md">
                    View
                  </button>
                </Link>
                <button className="btn btn-sm border-2 border-[#0C7779] text-[#0C7779] hover:bg-[#0C7779] hover:text-white font-bold px-2  py-2 rounded-lg shadow-md ml-20">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Items;
