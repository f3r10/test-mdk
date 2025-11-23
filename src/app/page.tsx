"use client";

import { useCheckout } from "@moneydevkit/nextjs";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    description: "6.1-inch display, A17 Pro chip, Titanium design",
    price: 20,
    image: "📱",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    description: "6.2-inch AMOLED, Snapdragon 8 Gen 3, AI features",
    price: 20,
    image: "📱",
  },
  {
    id: 3,
    name: "Google Pixel 8 Pro",
    description: "6.7-inch display, Tensor G3, Best camera",
    price: 20,
    image: "📱",
  },
  {
    id: 4,
    name: "OnePlus 12",
    description: "6.8-inch display, Snapdragon 8 Gen 3, Fast charging",
    price: 20,
    image: "📱",
  },
  {
    id: 5,
    name: "Xiaomi 14 Ultra",
    description: "6.73-inch display, Leica cameras, Premium build",
    price: 20,
    image: "📱",
  },
];

export default function HomePage() {
  const { navigate, isNavigating } = useCheckout();
  const [purchasingId, setPurchasingId] = useState<number | null>(null);

  const handlePurchase = (product: typeof products[0]) => {
    setPurchasingId(product.id);
    navigate({
      title: product.name,
      description: product.description,
      amount: product.price,
      currency: "SAT",
      successUrl: "/checkout/success",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-black py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">
            Premium Cellphones
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Discover the latest flagship smartphones
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-xl"
            >
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 h-48 flex items-center justify-center text-7xl">
                {product.image}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-zinc-900 dark:text-white">
                    ${product.price}
                  </span>
                  <button
                    onClick={() => handlePurchase(product)}
                    disabled={isNavigating && purchasingId === product.id}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium px-6 py-2 rounded-lg transition-colors"
                  >
                    {isNavigating && purchasingId === product.id
                      ? "Processing..."
                      : "Buy Now"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
