"use client"

import { Gamepad2, ShoppingCart } from "lucide-react"

export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-700 p-6 shadow-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Gamepad2 className="h-8 w-8 md:h-10 md:w-10" />
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-wide">
            INOVA DIGITAL
          </h1>
        </div>
        <button className="flex items-center gap-2 bg-white text-black px-4 py-2 md:px-5 md:py-2.5 rounded-2xl font-bold hover:scale-105 transition">
          <ShoppingCart className="h-5 w-5" />
          <span className="hidden md:inline">Comprar Agora</span>
        </button>
      </div>
    </header>
  )
}
