import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Catalog() {
  const { data: pieces = [], isLoading } = trpc.pieces.list.useQuery();

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-5xl font-bold text-blue-900 mb-4">Catálogo de Peças</h1>
        <p className="text-xl text-gray-600 mb-12">
          Explore nossa coleção completa de peças de artesanato em impressão 3D
        </p>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : pieces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pieces.map((piece) => (
              <Card key={piece.id} className="hover:shadow-lg transition overflow-hidden">
                <div className="relative h-64 overflow-hidden bg-gray-200">
                  <img
                    src={piece.imageUrl}
                    alt={piece.name}
                    className="w-full h-full object-cover hover:scale-105 transition"
                  />
                  {piece.featured && (
                    <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                      Destaque
                    </div>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-blue-900">{piece.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{piece.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {piece.material && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Material:</span>
                      <span className="font-semibold text-gray-900">{piece.material}</span>
                    </div>
                  )}
                  {piece.usage && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Uso:</span>
                      <span className="font-semibold text-gray-900">{piece.usage}</span>
                    </div>
                  )}
                  {piece.size && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Tamanho:</span>
                      <span className="font-semibold text-gray-900">{piece.size}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Nenhuma peça disponível no catálogo</p>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Catálogo de Artesanato 3D. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
