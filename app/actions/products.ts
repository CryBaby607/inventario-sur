"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ActionResponse, ProductWithCategory } from "@/lib/types";

export const ProductSchema = z.object({
  name: z.string().trim().min(1, "El nombre del producto es obligatorio"),
  description: z.string().trim().nullish(),
  quantity: z.coerce.number().int().min(0, "La cantidad no puede ser negativa").default(0),
  price: z.coerce.number().positive("El precio debe ser mayor a 0"),
  categoryId: z.string().trim().min(1, "La categoría es obligatoria"),
});

export type ProductFormInput = z.input<typeof ProductSchema>;

export async function createProduct(formData: ProductFormInput): Promise<ActionResponse<ProductWithCategory>> {
  try {
    const result = ProductSchema.safeParse(formData);
    if (!result.success) {
      return { success: false, error: result.error.issues[0].message };
    }

    const product = await prisma.product.create({
      data: result.data,
      include: { category: true },
    });
    
    // Revalidar las páginas que muestran productos
    revalidatePath("/products");
    revalidatePath("/");
    
    return { success: true, data: product };
  } catch (error) {
    return { success: false, error: "Error al crear el producto" };
  }
}

export async function updateProduct(
  id: string,
  formData: Partial<ProductFormInput>
): Promise<ActionResponse<ProductWithCategory>> {
  try {
    const result = ProductSchema.partial().safeParse(formData);
    if (!result.success) {
      return { success: false, error: result.error.issues[0].message };
    }

    const product = await prisma.product.update({
      where: { id },
      data: result.data,
      include: { category: true },
    });
    
    revalidatePath("/products");
    revalidatePath("/");
    
    return { success: true, data: product };
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2025") {
      return { success: false, error: "Producto no encontrado" };
    }
    return { success: false, error: "Error al actualizar el producto" };
  }
}

export async function deleteProduct(id: string): Promise<ActionResponse<void>> {
  try {
    await prisma.product.delete({
      where: { id },
    });
    
    revalidatePath("/products");
    revalidatePath("/");
    
    return { success: true, data: undefined };
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2025") {
      return { success: false, error: "Producto no encontrado" };
    }
    return { success: false, error: "Error al eliminar el producto" };
  }
}
