"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ActionResponse, Category } from "@/lib/types";

export const CategorySchema = z.object({
  name: z.string().trim().min(1, "El nombre de la categoría es obligatorio"),
});

export type CategoryFormInput = z.input<typeof CategorySchema>;

export async function createCategory(formData: CategoryFormInput): Promise<ActionResponse<Category>> {
  try {
    const result = CategorySchema.safeParse(formData);
    if (!result.success) {
      return { success: false, error: result.error.issues[0].message };
    }
    const category = await prisma.category.create({ data: result.data });
    
    // Revalidar las rutas que muestran categorías
    revalidatePath("/categories");
    revalidatePath("/products");
    
    return { success: true, data: category };
  } catch (error) {
    return { success: false, error: "Error al crear la categoría" };
  }
}
