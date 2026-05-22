"use client"

import { ProductCard } from "./product-card"

const products = [
  {
    name: "Air Cooler Cpu Thermalright Assassin X 120 R Digital Argb",
    price: "R$ 252,10",
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_680303-MLB92892928411_092025-F.webp",
    link: "https://meli.la/1sDgvsP",
  },
  {
    name: "Air Cooler AG620 Digital com Monitoramento",
    price: "R$ 299,90",
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_953107-MLA95842733511_102025-F.webp",
    link: "https://meli.la/1k5CQH8",
  },
  {
    name: "Fone de Ouvido Bluetooth Sem Fio à Prova d'Água",
    price: "R$ 42,29",
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_796018-MLA109098211706_042026-F.webp",
    link: "https://meli.la/2U6wfNB",
  },
]

export function ProductsSection() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <div className="text-center mb-14">
        <h3 className="text-4xl font-extrabold mb-4">Produtos em Destaque</h3>
        <p className="text-gray-400 text-lg">
          Escolha os melhores acessórios gamers para elevar seu nível.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </section>
  )
}
