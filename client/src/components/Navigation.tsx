import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";

export default function Navigation() {
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-white font-bold text-xl">Artesanato 3D</div>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" className="text-white hover:text-blue-100 transition">
            Home
          </Link>
          <Link href="/catalogo" className="text-white hover:text-blue-100 transition">
            Catálogo
          </Link>
          {user?.role === "admin" && (
            <Link href="/admin" className="text-white hover:text-blue-100 transition">
              Admin
            </Link>
          )}
          <Link href="/contato" className="text-white hover:text-blue-100 transition">
            Contato
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-white text-sm">{user.name || user.email}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => logout()}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Sair
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={() => (window.location.href = getLoginUrl())}
              className="bg-white text-blue-600 hover:bg-blue-50"
            >
              Entrar
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
