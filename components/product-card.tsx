"use client"

import { ShoppingBag } from "lucide-react"

interface Product {
  name: string
  price: string
  image: string
  link: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300 group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
      </div>

      <div className="p-6">
        <h4 className="text-2xl font-bold mb-3">{product.name}</h4>
        <p className="text-3xl text-blue-400 font-extrabold mb-5">
          {product.price}
        </p>

        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 py-3 rounded-2xl text-lg font-bold transition"
        >
          <ShoppingBag className="h-5 w-5" />
          Comprar
        </a>
      </div>
    </div>
  )
}
