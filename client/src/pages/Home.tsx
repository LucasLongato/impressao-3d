import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const { data: featuredPieces = [], isLoading } = trpc.pieces.featured.useQuery();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (featuredPieces.length === 0) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredPieces.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [featuredPieces.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index % featuredPieces.length);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredPieces.length) % featuredPieces.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredPieces.length);
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Carrossel */}
      <section className="container mx-auto px-4 py-12">
        <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg overflow-hidden shadow-2xl h-96">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            </div>
          ) : featuredPieces.length > 0 ? (
            <>
              {/* Slides */}
              <div className="relative h-full">
                {featuredPieces.map((piece, index) => (
                  <div
                    key={piece.id}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === currentSlide ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="flex h-full">
                      <div className="w-1/2 relative overflow-hidden">
                        <img
                          src={piece.imageUrl}
                          alt={piece.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="w-1/2 flex flex-col justify-center p-8 text-white">
                        <h2 className="text-4xl font-bold mb-4">{piece.name}</h2>
                        <p className="text-lg mb-6 line-clamp-3">{piece.description}</p>
                        <div className="flex gap-4">
                          <Link href="/catalogo">
                            <Button className="w-fit bg-white text-blue-600 hover:bg-blue-50">
                              Ver Catálogo
                            </Button>
                          </Link>
                          <a href="https://shopee.com.br/shop/759048751" target="_blank" rel="noopener noreferrer">
                            <Button className="w-fit bg-orange-500 text-white hover:bg-orange-600">
                              Comprar na Shopee
                            </Button>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Controles */}
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition"
              >
                <ChevronRight size={24} />
              </button>

              {/* Indicadores */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {featuredPieces.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition ${
                      index === currentSlide ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-white">
              <p>Nenhuma peça em destaque no momento</p>
            </div>
          )}
        </div>
      </section>

      {/* Seção de Boas-vindas */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-900 mb-4">Bem-vindo ao Nosso Catálogo</h1>
          <p className="text-xl text-gray-600 mb-8">
            Conheça nossas peças de artesanato produzidas com tecnologia de impressão 3D
          </p>
          <Link href="/catalogo">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
              Explorar Catálogo
            </Button>
          </Link>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Catálogo de Artesanato 3D. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
