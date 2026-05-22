import { Gamepad2 } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-500">
            <Gamepad2 className="h-5 w-5" />
            <span className="font-semibold">INOVA DIGITAL</span>
          </div>
          <p className="text-gray-500 text-center">
            © 2026 Inova Digital - Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
