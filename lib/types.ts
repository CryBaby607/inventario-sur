import { Prisma } from "@prisma/client";

// Discriminated union para respuestas estándar de Server Actions
export type ActionResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

// Tipos inferidos de Prisma para evitar interfaces manuales
export type Category = Prisma.CategoryGetPayload<{}>;

export type ProductWithCategory = Prisma.ProductGetPayload<{
  include: { category: true };
}>;
