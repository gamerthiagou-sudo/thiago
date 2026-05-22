import { HeroSection } from "@/components/hero-section"
import { ProductsSection } from "@/components/products-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function GamerStorePage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Header />
      <HeroSection />
      <ProductsSection />
      <NewsletterSection />
      <Footer />
    </div>
  )
}
