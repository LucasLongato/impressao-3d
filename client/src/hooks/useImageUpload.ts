import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export function useImageUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const uploadMutation = trpc.upload.image.useMutation();

  const uploadImage = async (file: File): Promise<{ url: string; key: string } | null> => {
    // Validate file
    if (!file.type.startsWith("image/")) {
      toast.error("Por favor, selecione um arquivo de imagem");
      return null;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("A imagem deve ter no máximo 5MB");
      return null;
    }

    setIsUploading(true);
    try {
      // Convert file to base64
      const reader = new FileReader();
      return new Promise((resolve) => {
        reader.onload = async () => {
          try {
            const base64 = (reader.result as string).split(",")[1];
            const result = await uploadMutation.mutateAsync({
              file: base64,
              filename: file.name,
              mimeType: file.type,
            });
            toast.success("Imagem enviada com sucesso!");
            resolve(result);
          } catch (error) {
            toast.error("Erro ao enviar imagem");
            console.error(error);
            resolve(null);
          } finally {
            setIsUploading(false);
          }
        };
        reader.readAsDataURL(file);
      });
    } catch (error) {
      toast.error("Erro ao processar imagem");
      console.error(error);
      setIsUploading(false);
      return null;
    }
  };

  return { uploadImage, isUploading };
}
