"use client"

import { Mail, Send } from "lucide-react"

export function NewsletterSection() {
  return (
    <section className="bg-zinc-950 py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-blue-600/20 p-4 rounded-full">
            <Mail className="h-10 w-10 text-blue-400" />
          </div>
        </div>

        <h3 className="text-4xl md:text-5xl font-extrabold mb-6 text-balance">
          Entre para o Mundo Gamer
        </h3>

        <p className="text-gray-400 text-lg md:text-xl mb-10 text-pretty">
          Receba promoções exclusivas, novidades e os produtos mais vendidos do
          momento.
        </p>

        <form
          className="flex flex-col md:flex-row gap-4 justify-center"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Digite seu e-mail"
            className="px-6 py-4 rounded-2xl text-black w-full md:w-[400px] focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition"
            required
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-bold text-lg transition hover:scale-105"
          >
            <Send className="h-5 w-5" />
            Receber Ofertas
          </button>
        </form>
      </div>
    </section>
  )
}
