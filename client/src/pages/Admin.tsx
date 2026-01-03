import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Trash2, Edit2, Plus, Upload } from "lucide-react";
import { toast } from "sonner";
import { useImageUpload } from "@/hooks/useImageUpload";

export default function Admin() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const { uploadImage, isUploading } = useImageUpload();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    material: "",
    usage: "",
    size: "",
    imageUrl: "",
    featured: false,
  });

  const { data: pieces = [], refetch } = trpc.pieces.list.useQuery();
  const createMutation = trpc.pieces.create.useMutation();
  const updateMutation = trpc.pieces.update.useMutation();
  const deleteMutation = trpc.pieces.delete.useMutation();

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      window.location.href = "/";
    }
  }, [user, loading]);

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return null;
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, featured: checked }));
  };

  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData((prev) => ({ ...prev, imageUrl: url }));
    if (url) {
      setImagePreview(url);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const result = await uploadImage(file);
    if (result) {
      setFormData((prev) => ({ ...prev, imageUrl: result.url }));
      setImagePreview(result.url);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.imageUrl) {
      toast.error("Preencha os campos obrigatórios: nome, descrição e imagem");
      return;
    }

    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          ...formData,
        });
        toast.success("Peça atualizada com sucesso!");
      } else {
        await createMutation.mutateAsync(formData);
        toast.success("Peça criada com sucesso!");
      }

      setFormData({
        name: "",
        description: "",
        material: "",
        usage: "",
        size: "",
        imageUrl: "",
        featured: false,
      });
      setImagePreview("");
      setEditingId(null);
      setIsOpen(false);
      refetch();
    } catch (error) {
      toast.error("Erro ao salvar peça");
      console.error(error);
    }
  };

  const handleEdit = (piece: any) => {
    setFormData({
      name: piece.name,
      description: piece.description,
      material: piece.material || "",
      usage: piece.usage || "",
      size: piece.size || "",
      imageUrl: piece.imageUrl,
      featured: piece.featured,
    });
    setImagePreview(piece.imageUrl);
    setEditingId(piece.id);
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta peça?")) {
      try {
        await deleteMutation.mutateAsync({ id });
        toast.success("Peça deletada com sucesso!");
        refetch();
      } catch (error) {
        toast.error("Erro ao deletar peça");
        console.error(error);
      }
    }
  };

  const handleCloseDialog = () => {
    setIsOpen(false);
    setEditingId(null);
    setFormData({
      name: "",
      description: "",
      material: "",
      usage: "",
      size: "",
      imageUrl: "",
      featured: false,
    });
    setImagePreview("");
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-5xl font-bold text-blue-900">Painel Administrativo</h1>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    name: "",
                    description: "",
                    material: "",
                    usage: "",
                    size: "",
                    imageUrl: "",
                    featured: false,
                  });
                  setImagePreview("");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="mr-2" size={20} />
                Nova Peça
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingId ? "Editar Peça" : "Adicionar Nova Peça"}</DialogTitle>
                <DialogDescription>
                  Preencha os detalhes da peça de artesanato
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome *</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Nome da peça"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Descrição *</label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    placeholder="Descrição detalhada"
                    required
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Material</label>
                    <Input
                      name="material"
                      value={formData.material}
                      onChange={handleFormChange}
                      placeholder="Ex: PLA, ABS"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Uso</label>
                    <Input
                      name="usage"
                      value={formData.usage}
                      onChange={handleFormChange}
                      placeholder="Ex: Decoração, Utilitário"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tamanho</label>
                  <Input
                    name="size"
                    value={formData.size}
                    onChange={handleFormChange}
                    placeholder="Ex: 10x10x10 cm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Imagem da Peça *</label>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <label className="flex-1">
                        <div className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                          <Upload size={20} className="text-gray-600" />
                          <span className="text-sm text-gray-600">
                            {isUploading ? "Enviando..." : "Clique para enviar"}
                          </span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          disabled={isUploading}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <div className="text-xs text-gray-500">ou insira a URL manualmente:</div>
                    <Input
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={handleImageUrlChange}
                      placeholder="https://..."
                      required
                    />
                  </div>
                  {imagePreview && (
                    <div className="mt-4 relative h-48 bg-gray-200 rounded overflow-hidden">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={() => setImagePreview("")}
                      />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={handleCheckboxChange}
                  />
                  <label htmlFor="featured" className="text-sm font-medium cursor-pointer">
                    Destacar no carrossel
                  </label>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={createMutation.isPending || updateMutation.isPending || isUploading}
                  >
                    {editingId ? "Atualizar" : "Criar"} Peça
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCloseDialog}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Lista de Peças */}
        <div className="space-y-4">
          {pieces.length > 0 ? (
            pieces.map((piece) => (
              <Card key={piece.id} className="hover:shadow-lg transition">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="w-32 h-32 flex-shrink-0 bg-gray-200 rounded overflow-hidden">
                      <img
                        src={piece.imageUrl}
                        alt={piece.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-blue-900">{piece.name}</h3>
                          <p className="text-gray-600 mt-1 line-clamp-2">{piece.description}</p>
                          <div className="flex gap-4 mt-3 text-sm text-gray-600">
                            {piece.material && <span>Material: {piece.material}</span>}
                            {piece.usage && <span>Uso: {piece.usage}</span>}
                            {piece.size && <span>Tamanho: {piece.size}</span>}
                          </div>
                          {piece.featured && (
                            <div className="mt-2 inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-semibold">
                              Destacado no carrossel
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(piece)}
                            className="text-blue-600"
                          >
                            <Edit2 size={16} />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(piece.id)}
                            className="text-red-600"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">Nenhuma peça cadastrada</p>
            </div>
          )}
        </div>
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
