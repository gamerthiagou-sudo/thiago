"use client"

import { ChevronRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop"
        alt="Banner Gamer com setup de jogos"
        className="w-full h-[500px] object-cover opacity-40"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight text-balance">
          MONTE SEU SETUP
          <br />
          DOS SONHOS
        </h2>

        <p className="max-w-2xl text-lg md:text-2xl text-gray-200 mb-8 text-pretty">
          Produtos gamers com ofertas exclusivas, qualidade premium e envio rápido.
        </p>

        <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-2xl text-xl font-bold shadow-2xl transition hover:scale-110">
          VER OFERTAS
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  )
}
