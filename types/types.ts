export type PhotoNote = {
  id: string;
  title: string;
  description: string;
  imageUri: string | null; // <= AHORA PERMITE NOTAS SIN FOTO
  createdAt: string;
  updatedAt: string;
};
